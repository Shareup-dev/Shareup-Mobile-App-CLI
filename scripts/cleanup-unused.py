#!/usr/bin/env python3
"""
Auto-cleanup unused imports and variables from ESLint warnings.
Safe operations only - preserves functionality.
"""

import json
import subprocess
import re
import sys

def get_eslint_unused_vars():
    """Get all no-unused-vars warnings from ESLint"""
    result = subprocess.run(
        ['npx', 'eslint', 'app/', '--ext', '.js,.jsx', '-f', 'json'],
        capture_output=True,
        text=True,
        cwd='/workspaces/Shareup-Mobile-App-CLI'
    )
    
    try:
        data = json.loads(result.stdout)
    except:
        print("Failed to parse ESLint output")
        return {}
    
    file_issues = {}
    for file_data in data:
        filepath = file_data.get('filePath', '')
        if not filepath or '/app/' not in filepath:
            continue
            
        unused_vars = [
            m for m in file_data.get('messages', [])
            if m.get('ruleId') == 'no-unused-vars' and 'is defined but never used' in m.get('message', '')
        ]
        
        if unused_vars:
            file_issues[filepath] = unused_vars
    
    return file_issues

def remove_unused_import(filepath, line_num, var_name):
    """Remove unused import from file"""
    try:
        with open(filepath, 'r') as f:
            lines = f.readlines()
        
        if line_num > len(lines):
            return False
        
        line = lines[line_num - 1]
        
        # Case 1: Single import on line: import Foo from 'bar';
        if re.match(r'^import\s+' + re.escape(var_name) + r'\s+from\s+[\'"]', line):
            lines[line_num - 1] = ''  # Remove entire line
            with open(filepath, 'w') as f:
                f.writelines(lines)
            return True
        
        # Case 2: Named import in destructuring: import {Foo, Bar} from 'baz';
        if '{' in line and var_name in line:
            # Remove from destructured imports
            pattern = r'[,\s]*' + re.escape(var_name) + r'[,\s]*'
            new_line = re.sub(pattern, '', line)
            # Clean up double commas and spaces
            new_line = re.sub(r',\s*,', ',', new_line)
            new_line = re.sub(r'{\s*,', '{', new_line)
            new_line = re.sub(r',\s*}', '}', new_line)
            # If empty destructuring, remove entire line
            if re.match(r'^import\s+{\s*}\s+from', new_line):
                new_line = ''
            lines[line_num - 1] = new_line
            with open(filepath, 'w') as f:
                f.writelines(lines)
            return True
        
        return False
    except Exception as e:
        print(f"Error processing {filepath}:{line_num} - {e}")
        return False

def main():
    print("🔍 Scanning for unused variables...")
    file_issues = get_eslint_unused_vars()
    
    if not file_issues:
        print("✅ No unused variables found!")
        return
    
    total_files = len(file_issues)
    total_issues = sum(len(issues) for issues in file_issues.values())
    print(f"📊 Found {total_issues} unused vars in {total_files} files")
    
    fixed_count = 0
    for filepath, issues in sorted(file_issues.items(), key=lambda x: -len(x[1]))[:10]:  # Top 10 files
        filename = filepath.split('/app/')[-1]
        print(f"\n📝 {filename} ({len(issues)} issues)")
        
        # Only fix imports (safer than variables)
        import_issues = [i for i in issues if 'is defined but never used' in i['message'] and i['line'] < 50]
        
        for issue in import_issues[:5]:  # Max 5 per file per run
            var_name = issue['message'].split("'")[1]
            line_num = issue['line']
            
            if remove_unused_import(filepath, line_num, var_name):
                print(f"   ✓ Removed unused import '{var_name}' at line {line_num}")
                fixed_count += 1
            else:
                print(f"   ⚠ Could not auto-fix '{var_name}' at line {line_num}")
    
    print(f"\n✅ Auto-fixed {fixed_count} unused imports")
    print("💡 Run 'npm run lint' to see remaining issues")

if __name__ == '__main__':
    main()
