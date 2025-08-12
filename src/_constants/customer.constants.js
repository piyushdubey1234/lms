function validateCustomer(data) {
    const errors = {};

    // Name
    if (!data.name || data.name.trim() === '') {
        errors.name = 'Name is required';
    }

    // Email
    if (!data.email || data.email.trim() === '') {
        errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(data.email)) {
        errors.email = 'Email is invalid';
    }

    // Phone
    if (!data.phone || data.phone.trim() === '') {
        errors.phone = 'Phone number is required';
    } else if (!/^[0-9]{10}$/.test(data.phone)) {
        errors.phone = 'Phone number must be 10 digits';
    }

    // Address
    if (!data.address || data.address.trim() === '') {
        errors.address = 'Address is required';
    }

    return errors;
}
