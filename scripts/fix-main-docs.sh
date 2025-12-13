#!/bin/bash

# Fix docs/SECURITY.md - heading style consistency
if [ -f "docs/SECURITY.md" ]; then
  # Use ATX style headings (# ## ###) consistently
  sed -i 's/^## \*\*\(.*\)\*\*$/## \1/g' docs/SECURITY.md
  sed -i 's/^### \*\*\(.*\)\*\*$/### \1/g' docs/SECURITY.md
  echo "✅ Fixed docs/SECURITY.md"
fi

# Fix docs/SCREENSHOT_GUIDE.md - code language
if [ -f "docs/SCREENSHOT_GUIDE.md" ]; then
  # Add bash language to code blocks
  awk '/^```$/ && !lang {print "```bash"; lang=1; next} /^```/ {lang=0} 1' docs/SCREENSHOT_GUIDE.md > /tmp/screenshot.md
  mv /tmp/screenshot.md docs/SCREENSHOT_GUIDE.md
  echo "✅ Fixed docs/SCREENSHOT_GUIDE.md"
fi

# Fix security/reports/SECURITY_ISSUES_REPORT.md
if [ -f "security/reports/SECURITY_ISSUES_REPORT.md" ]; then
  # Add blank lines around code blocks
  sed -i '/^```/i\\' security/reports/SECURITY_ISSUES_REPORT.md
  sed -i '/^```$/a\\' security/reports/SECURITY_ISSUES_REPORT.md
  echo "✅ Fixed security/reports/SECURITY_ISSUES_REPORT.md"
fi

echo "🎉 Main docs fixed!"
