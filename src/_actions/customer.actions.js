import { customerService } from "../_services/customer.service";
import { alertActions } from './';
import { customerConstants } from "../_constants/customer.constants";



export const customerActions = {
    createCustomer
}

function createCustomer(data, pagination) {
    return (dispatch, getState) => {
        dispatch(request());

        const userId = getState().authentication.user._id; // adjust path if different
        const customerData = { ...data, createdBy: userId }; // include createdBy

        customerService.createCustomer(customerData)
            .then(
                customer => {
                    dispatch(alertActions.success("Customer Added Successfully."));
                    dispatch(success(customer));
                    dispatch(this.getCustomerList(pagination));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error));
                }
            );
    };

    function request() {
        return { type: customerConstants.CREATE_CUSTOMER_REQUEST };
    }
    function success(customer) {
        return { type: customerConstants.CREATE_CUSTOMER_SUCCESS, customer };
    }
    function failure(error) {
        return { type: customerConstants.CREATE_CUSTOMER_FAILURE, error };
    }
}
