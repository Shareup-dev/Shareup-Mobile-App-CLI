#!/bin/bash

# ShareUp - Secure Keystore Password Generator and Configuration Script
# This script generates strong passwords and updates gradle.properties securely

set -e  # Exit on error

echo "=============================================="
echo "ShareUp Keystore Security Configuration"
echo "=============================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
GRADLE_PROPS_FILE="android/gradle.properties"
BACKUP_DIR="security/keystore-backup"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")

# Function to generate strong password
generate_password() {
    # Generate 20 character password with uppercase, lowercase, numbers, and symbols
    openssl rand -base64 32 | tr -d "=+/" | cut -c1-20
}

# Function to backup existing configuration
backup_config() {
    echo -e "${YELLOW}Creating backup of current configuration...${NC}"
    mkdir -p "$BACKUP_DIR"
    if [ -f "$GRADLE_PROPS_FILE" ]; then
        cp "$GRADLE_PROPS_FILE" "$BACKUP_DIR/gradle.properties.backup.$TIMESTAMP"
        echo -e "${GREEN}✓ Backup created: $BACKUP_DIR/gradle.properties.backup.$TIMESTAMP${NC}"
    fi
}

# Function to check if gradle.properties exists
check_gradle_properties() {
    if [ ! -f "$GRADLE_PROPS_FILE" ]; then
        echo -e "${RED}ERROR: $GRADLE_PROPS_FILE not found!${NC}"
        echo "Please run this script from the project root directory."
        exit 1
    fi
}

# Main execution
main() {
    echo "This script will:"
    echo "  1. Generate secure random passwords for your keystore"
    echo "  2. Backup your current gradle.properties"
    echo "  3. Update gradle.properties with new passwords"
    echo "  4. Save passwords securely"
    echo ""
    echo -e "${YELLOW}⚠️  WARNING: This will change your keystore passwords!${NC}"
    echo "   Make sure you have access to your keystore file before proceeding."
    echo ""
    read -p "Do you want to continue? (yes/no): " confirm

    if [ "$confirm" != "yes" ]; then
        echo "Operation cancelled."
        exit 0
    fi

    # Check if gradle.properties exists
    check_gradle_properties

    # Generate new passwords
    echo ""
    echo -e "${GREEN}Generating secure passwords...${NC}"
    STORE_PASSWORD=$(generate_password)
    KEY_PASSWORD=$(generate_password)

    echo ""
    echo "Generated passwords (save these securely!):"
    echo "=============================================="
    echo -e "${GREEN}Store Password:${NC} $STORE_PASSWORD"
    echo -e "${GREEN}Key Password:${NC}   $KEY_PASSWORD"
    echo "=============================================="
    echo ""

    # Create backup
    backup_config

    # Update gradle.properties
    echo ""
    echo -e "${YELLOW}Updating gradle.properties...${NC}"

    # Create temporary file
    TEMP_FILE=$(mktemp)

    # Process the file
    while IFS= read -r line; do
        if [[ $line == MYAPP_UPLOAD_STORE_PASSWORD=* ]]; then
            echo "MYAPP_UPLOAD_STORE_PASSWORD=$STORE_PASSWORD" >> "$TEMP_FILE"
        elif [[ $line == MYAPP_UPLOAD_KEY_PASSWORD=* ]]; then
            echo "MYAPP_UPLOAD_KEY_PASSWORD=$KEY_PASSWORD" >> "$TEMP_FILE"
        else
            echo "$line" >> "$TEMP_FILE"
        fi
    done < "$GRADLE_PROPS_FILE"

    # Replace original file
    mv "$TEMP_FILE" "$GRADLE_PROPS_FILE"

    echo -e "${GREEN}✓ gradle.properties updated successfully${NC}"

    # Save passwords to secure file
    PASSWORD_FILE="$BACKUP_DIR/keystore-passwords-$TIMESTAMP.txt"
    cat > "$PASSWORD_FILE" << EOF
ShareUp Keystore Passwords
Generated: $(date)
================================

Store Password: $STORE_PASSWORD
Key Password:   $KEY_PASSWORD

Keystore Configuration:
- File: android/app/shareup-key.keystore
- Alias: shareup-alias

IMPORTANT:
- Keep this file secure and never commit to git
- Store these passwords in a password manager
- Update your CI/CD environment variables with these passwords
- Delete this file after saving passwords securely

================================
EOF

    chmod 600 "$PASSWORD_FILE"  # Make file readable only by owner
    echo ""
    echo -e "${GREEN}✓ Passwords saved to: $PASSWORD_FILE${NC}"
    echo ""

    # Security reminders
    echo -e "${YELLOW}⚠️  IMPORTANT SECURITY REMINDERS:${NC}"
    echo "  1. Save these passwords in a secure password manager"
    echo "  2. Never commit gradle.properties or the password file to git"
    echo "  3. Update CI/CD environment variables if you use automated builds"
    echo "  4. Store your keystore file (.keystore) in a secure location"
    echo "  5. Create encrypted backups of your keystore file"
    echo ""
    echo -e "${GREEN}✓ Keystore password configuration complete!${NC}"
    echo ""
    echo "Next steps:"
    echo "  1. Save passwords to your password manager"
    echo "  2. Test your build: cd android && ./gradlew bundleRelease"
    echo "  3. Delete the password file after saving: rm $PASSWORD_FILE"
    echo ""
}

# Run main function
main
