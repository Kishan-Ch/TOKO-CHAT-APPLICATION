export const validateName = (name: string): string | null => {
    if (!name || name.trim().length === 0) {
        return "Name is required!";
    }
    return null;
};

export const validateCountryCode = (countryCode: string): string | null => {
    const regex = /^\+[1-9]\d{0,3}$/;
    if (!countryCode) {
        return "Country Code is required!";
    }
    if (!regex.test(countryCode)) {
        return "Enter a valid country code";
    }
    return null;
};

export const validatePhoneNo = (phoneNo: string): string | null => {
    const regex = /^[1-9][0-9]\d{6,14}$/;
    if (!phoneNo) {
        return "Contact Number is required!";
    }
    if (!regex.test(phoneNo)) {
        return "Enter a valid Contact Number";
    }
    return null;
};

export const validateProfileImage = (image: { uri: string; type?: string; fileSize?: number; } | null): string | null => {
    if (!image) {
        return "Profile Image is required!";
    }
    if (image.type && !["image/jpeg", "image/jpg", "image/png"].includes(image.type)) {
        return "Select a valid image type (JPEG, JPG, PNG)";
    }
    if (image.fileSize && image.fileSize > 10 * 1024 * 1024) { // 10MB
        return "Profile must be less than 10MB"
    }
    return null;
}; 