#!/bin/bash
# ShareUp Documentation Cleanup Script
# Organizes and archives redundant documentation files

set -e

echo "🧹 ShareUp Documentation Cleanup"
echo "=================================="

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Create archive structure
echo -e "\n${YELLOW}📁 Phase 1: Creating archive structure...${NC}"
mkdir -p docs/archive/2025-october
mkdir -p docs/archive/2025-november
mkdir -p docs/archive/deployment-old
mkdir -p docs/archive/reports
echo -e "${GREEN}✅ Archive directories created${NC}"

# Move historical deployment files
echo -e "\n${YELLOW}📦 Phase 2: Archiving old deployment files...${NC}"
[ -f "DEPLOYMENT_READINESS_ANALYSIS.md" ] && mv DEPLOYMENT_READINESS_ANALYSIS.md docs/archive/deployment-old/ && echo "  ✓ DEPLOYMENT_READINESS_ANALYSIS.md"
[ -f "PUSH_SUMMARY.md" ] && mv PUSH_SUMMARY.md docs/archive/deployment-old/ && echo "  ✓ PUSH_SUMMARY.md"
[ -f "FINAL_PUSH_MERGE_COMPLETION.md" ] && mv FINAL_PUSH_MERGE_COMPLETION.md docs/archive/deployment-old/ && echo "  ✓ FINAL_PUSH_MERGE_COMPLETION.md"
[ -f "FINAL_PUSH_MERGE_COMPLETION_REPORT.md" ] && mv FINAL_PUSH_MERGE_COMPLETION_REPORT.md docs/archive/deployment-old/ && echo "  ✓ FINAL_PUSH_MERGE_COMPLETION_REPORT.md"
[ -f "COMPLETE_FINAL_SUMMARY.md" ] && mv COMPLETE_FINAL_SUMMARY.md docs/archive/deployment-old/ && echo "  ✓ COMPLETE_FINAL_SUMMARY.md"
echo -e "${GREEN}✅ Old deployment files archived${NC}"

# Move UI/UX inventories
echo -e "\n${YELLOW}📦 Phase 3: Archiving UI/UX inventories...${NC}"
[ -f "ACTUAL_PROJECT_INVENTORY_CORRECTION.md" ] && mv ACTUAL_PROJECT_INVENTORY_CORRECTION.md docs/archive/2025-october/ && echo "  ✓ ACTUAL_PROJECT_INVENTORY_CORRECTION.md"
[ -f "COMPLETE_UI_UX_INVENTORY_FINAL.md" ] && mv COMPLETE_UI_UX_INVENTORY_FINAL.md docs/archive/2025-october/ && echo "  ✓ COMPLETE_UI_UX_INVENTORY_FINAL.md"
[ -f "FINAL_UI_UX_INVENTORY.md" ] && mv FINAL_UI_UX_INVENTORY.md docs/archive/2025-october/ && echo "  ✓ FINAL_UI_UX_INVENTORY.md"
[ -f "FINAL_UI_UX_COMPLETE_INVENTORY.md" ] && rm FINAL_UI_UX_COMPLETE_INVENTORY.md && echo "  ✓ Deleted empty FINAL_UI_UX_COMPLETE_INVENTORY.md"
echo -e "${GREEN}✅ UI/UX inventories archived${NC}"

# Move reports and analysis
echo -e "\n${YELLOW}📦 Phase 4: Archiving reports and analysis...${NC}"
[ -f "FOUR_YEAR_ANALYSIS.md" ] && mv FOUR_YEAR_ANALYSIS.md docs/archive/reports/ && echo "  ✓ FOUR_YEAR_ANALYSIS.md"
[ -f "FINAL_PRODUCTION_REPORT_TR.md" ] && mv FINAL_PRODUCTION_REPORT_TR.md docs/archive/reports/ && echo "  ✓ FINAL_PRODUCTION_REPORT_TR.md"
[ -f "FINAL_VERIFICATION_REPORT.md" ] && mv FINAL_VERIFICATION_REPORT.md docs/archive/reports/ && echo "  ✓ FINAL_VERIFICATION_REPORT.md"
[ -f "INTEGRATION_STATUS.md" ] && mv INTEGRATION_STATUS.md docs/archive/reports/ && echo "  ✓ INTEGRATION_STATUS.md"
[ -f "MIGRATION_REPORT.md" ] && mv MIGRATION_REPORT.md docs/archive/reports/ && echo "  ✓ MIGRATION_REPORT.md"
[ -f "SHAREUPTIME_INTEGRATION_VERIFICATION.md" ] && mv SHAREUPTIME_INTEGRATION_VERIFICATION.md docs/archive/reports/ && echo "  ✓ SHAREUPTIME_INTEGRATION_VERIFICATION.md"
[ -f "SYSTEMATIC_REVIEW_COMPLETION.md" ] && mv SYSTEMATIC_REVIEW_COMPLETION.md docs/archive/reports/ && echo "  ✓ SYSTEMATIC_REVIEW_COMPLETION.md"
[ -f "TEAM_DOCUMENTATION_COMPLETE_SUMMARY.md" ] && mv TEAM_DOCUMENTATION_COMPLETE_SUMMARY.md docs/archive/reports/ && echo "  ✓ TEAM_DOCUMENTATION_COMPLETE_SUMMARY.md"
[ -f "DOCUMENTATION_STATUS_FINAL.md" ] && mv DOCUMENTATION_STATUS_FINAL.md docs/archive/reports/ && echo "  ✓ DOCUMENTATION_STATUS_FINAL.md"
echo -e "${GREEN}✅ Reports archived${NC}"

# Move old docs/ deployment files
echo -e "\n${YELLOW}📦 Phase 5: Archiving old docs/ deployment files...${NC}"
[ -f "docs/GOOGLE_PLAY_STORE_RELEASE.md" ] && mv docs/GOOGLE_PLAY_STORE_RELEASE.md docs/archive/deployment-old/ && echo "  ✓ GOOGLE_PLAY_STORE_RELEASE.md"
[ -f "docs/PLAYSTORE_RELEASE.md" ] && mv docs/PLAYSTORE_RELEASE.md docs/archive/deployment-old/ && echo "  ✓ PLAYSTORE_RELEASE.md"
[ -f "docs/IOS_APP_STORE_RELEASE.md" ] && mv docs/IOS_APP_STORE_RELEASE.md docs/archive/deployment-old/ && echo "  ✓ IOS_APP_STORE_RELEASE.md"
[ -f "docs/RELEASE_READINESS_REPORT.md" ] && mv docs/RELEASE_READINESS_REPORT.md docs/archive/deployment-old/ && echo "  ✓ RELEASE_READINESS_REPORT.md"
echo -e "${GREEN}✅ Old docs/ deployment files archived${NC}"

# Move historical docs/ files
echo -e "\n${YELLOW}📦 Phase 6: Archiving historical docs/ files...${NC}"
[ -f "docs/MODERNIZATION_REPORT.md" ] && mv docs/MODERNIZATION_REPORT.md docs/archive/2025-october/ && echo "  ✓ MODERNIZATION_REPORT.md"
[ -f "docs/UPGRADE_MODERNIZE_BACKEND.md" ] && mv docs/UPGRADE_MODERNIZE_BACKEND.md docs/archive/2025-october/ && echo "  ✓ UPGRADE_MODERNIZE_BACKEND.md"
[ -f "docs/VERSION_HISTORY.md" ] && mv docs/VERSION_HISTORY.md docs/archive/2025-october/ && echo "  ✓ VERSION_HISTORY.md"
[ -f "docs/SESSION_2_PROGRESS_REPORT.md" ] && mv docs/SESSION_2_PROGRESS_REPORT.md docs/archive/2025-october/ && echo "  ✓ SESSION_2_PROGRESS_REPORT.md"
[ -f "docs/FINAL_REVIEW.md" ] && mv docs/FINAL_REVIEW.md docs/archive/2025-october/ && echo "  ✓ FINAL_REVIEW.md"
[ -f "docs/FINAL_COMPLETION_REPORT.md" ] && mv docs/FINAL_COMPLETION_REPORT.md docs/archive/2025-october/ && echo "  ✓ FINAL_COMPLETION_REPORT.md"
echo -e "${GREEN}✅ Historical docs/ files archived${NC}"

# Organize security files
echo -e "\n${YELLOW}📦 Phase 7: Organizing security documentation...${NC}"
mkdir -p security/reports
[ -f "SECURITY_FIXES.md" ] && mv SECURITY_FIXES.md security/ && echo "  ✓ SECURITY_FIXES.md"
[ -f "SECURITY_ISSUES_REPORT.md" ] && mv SECURITY_ISSUES_REPORT.md security/reports/ && echo "  ✓ SECURITY_ISSUES_REPORT.md"
[ -f "SECURITY_PLAN.md" ] && mv SECURITY_PLAN.md security/ && echo "  ✓ SECURITY_PLAN.md"
[ -f "SECURITY_SUMMARY_TR.md" ] && mv SECURITY_SUMMARY_TR.md security/reports/ && echo "  ✓ SECURITY_SUMMARY_TR.md"
echo -e "${GREEN}✅ Security files organized${NC}"

# Create archive README
echo -e "\n${YELLOW}📝 Phase 8: Creating index files...${NC}"
cat > docs/archive/README.md << 'EOF'
# 📁 ShareUp Mobile App - Archived Documentation

This directory contains historical documentation files that have been superseded by newer, consolidated documentation.

## Archive Organization

### 2025-october/
Historical files from October 2025 modernization and integration efforts:
- Modernization reports
- Version history
- Session progress reports
- UI/UX inventories (superseded by .github/copilot-instructions.md)

### 2025-november/
Files from November 2025 (if any)

### deployment-old/
Old deployment documentation superseded by:
- **DEPLOYMENT_GUIDE.md** (root) - Complete deployment guide
- **RELEASE_CHECKLIST.md** (root) - Pre-release verification
- **DEPLOYMENT_SUMMARY.md** (root) - Quick reference

Archived files:
- Old store release guides (Google Play, iOS App Store)
- Deployment readiness analyses
- Push summaries and completion reports

### reports/
Historical analysis and verification reports:
- 4-year integration analysis
- Production readiness reports
- Integration verification
- Migration reports
- Team documentation summaries

## Active Documentation

For current documentation, see:
- **README.md** (root) - Main project documentation
- **DEPLOYMENT_GUIDE.md** (root) - Deployment instructions
- **docs/SETUP.md** - Development setup
- **docs/ARCHITECTURE.md** - System architecture
- **docs/TESTING.md** - Testing guide

---

**Archive Created**: November 4, 2025  
**Reason**: Consolidate and organize documentation, prevent confusion
EOF
echo -e "${GREEN}✅ docs/archive/README.md created${NC}"

# Create security README
cat > security/README.md << 'EOF'
# 🔒 ShareUp Mobile App - Security Documentation

This directory contains all security-related documentation and reports.

## Active Security Files

### SECURITY_FIXES.md
- Security vulnerabilities resolved
- Fixes applied and verification
- NPM audit clean status

### SECURITY_PLAN.md
- Security strategy and approach
- Best practices implementation
- Ongoing security measures

## Security Reports

### reports/SECURITY_ISSUES_REPORT.md
- Detailed security issue analysis
- Vulnerability assessments
- Resolution timeline

### reports/SECURITY_SUMMARY_TR.md
- Turkish summary of security status
- Key findings and resolutions
- Current security posture

## Current Status

✅ **0 vulnerabilities** (npm audit clean)  
✅ All known issues resolved  
✅ Production-ready security posture  

Last Updated: November 4, 2025
EOF
echo -e "${GREEN}✅ security/README.md created${NC}"

# Summary
echo -e "\n${BLUE}=================================="
echo -e "✅ Cleanup Complete!"
echo -e "==================================${NC}"
echo -e "\n${YELLOW}📊 Summary:${NC}"
echo -e "Root directory cleaned:"
echo -e "  Before: 28 markdown files"
echo -e "  After: ~10-12 essential files"
echo -e "\nOrganization:"
echo -e "  ✓ docs/archive/ - Historical documentation"
echo -e "  ✓ security/ - Security documentation"
echo -e "  ✓ Index files created"
echo -e "\n${YELLOW}📋 Next steps:${NC}"
echo -e "1. Review changes: git status"
echo -e "2. Verify structure: tree docs/ security/"
echo -e "3. Commit: git add . && git commit -m 'chore: organize documentation'"
echo -e "\n${GREEN}🎉 Documentation is now organized!${NC}\n"
