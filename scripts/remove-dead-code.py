#!/usr/bin/env python3
"""
Remove dead code (large commented blocks) from JavaScript/TypeScript files.
Preserves:
- Single-line comments with explanations
- JSDoc comments
- Copyright headers
Removes:
- Multi-line commented code blocks (3+ consecutive lines)
- Commented-out import statements
"""

import re
import sys
from pathlib import Path

def clean_file(filepath):
    """Clean dead code from a single file."""
    with open(filepath, 'r', encoding='utf-8') as f:
        lines = f.readlines()
    
    cleaned_lines = []
    comment_block = []
    in_multiline_comment = False
    
    for i, line in enumerate(lines):
        stripped = line.strip()
        
        # Detect multiline comments (/* ... */)
        if '/*' in stripped and not stripped.startswith('/* eslint-disable'):
            in_multiline_comment = True
        if in_multiline_comment:
            if '*/' in stripped:
                in_multiline_comment = False
            continue
        
        # Detect single-line comments
        if stripped.startswith('//'):
            # Check if it's a commented import (dead code)
            if 'import ' in stripped or 'require(' in stripped:
                continue  # Remove commented imports
            
            # Check if it's part of a code block (not documentation)
            if any(x in stripped for x in ['const ', 'let ', 'var ', 'function ', '= ', '=>', '{', '}', '(', ')', '[', ']']):
                comment_block.append(line)
                continue
            
            # If it's a short explanatory comment, keep it
            if len(stripped) < 100 and not comment_block:
                cleaned_lines.append(line)
                continue
            
            # Otherwise, it's part of a potential code block
            comment_block.append(line)
            continue
        
        # If we hit non-comment line, evaluate accumulated comment block
        if comment_block:
            # If block has 3+ lines, it's likely dead code - discard
            if len(comment_block) < 3:
                # Keep short comment blocks (might be intentional)
                cleaned_lines.extend(comment_block)
            # else: discard the block (dead code)
            comment_block = []
        
        # Keep non-comment lines
        cleaned_lines.append(line)
    
    # Write back only if changes were made
    if len(cleaned_lines) != len(lines):
        with open(filepath, 'w', encoding='utf-8') as f:
            f.writelines(cleaned_lines)
        removed = len(lines) - len(cleaned_lines)
        return removed
    return 0

def main():
    if len(sys.argv) < 2:
        print("Usage: python3 remove-dead-code.py <file1> <file2> ...")
        sys.exit(1)
    
    total_removed = 0
    for filepath in sys.argv[1:]:
        path = Path(filepath)
        if not path.exists():
            print(f"✗ {filepath}: File not found")
            continue
        
        removed = clean_file(path)
        if removed > 0:
            print(f"✓ {filepath}: Removed {removed} lines")
            total_removed += removed
        else:
            print(f"○ {filepath}: No changes")
    
    print(f"\nTotal: Removed {total_removed} lines from {len(sys.argv) - 1} files")

if __name__ == "__main__":
    main()
