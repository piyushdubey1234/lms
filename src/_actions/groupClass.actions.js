import { userConstants, groupClassConstants } from '../_constants';
import { userService, groupClassService } from '../_services';
import { alertActions } from '.';
// import { toast } from 'react-toastify';
export const groupClassActions = {

    login,
    logout,
    disablegroupClass,
    getAllgroupClass,
    creategroupClassUser,
    updategroupClassUser,
    getGroupClassUserList,
    deleteRestoCat,
    uploadImageClear,
    getgroupClassUserById,
    updateGroupClassUserPassword,
    getParkingList,
};
function login(data, props) {
    return dispatch => {
        dispatch(request({ data }));
        userService.login(data)
            .then(
                user => {
                    dispatch(success(user));
                    props.history.push({ pathname: 'app/dashboard' });
                },
                error => {
                    console.log("errorerror ", error);
                    dispatch(failure(error));
                    dispatch(alertActions.error(error));
                }
            );
    };

    function request(user) { return { type: userConstants.LOGIN_REQUEST, user } }
    function success(user) { return { type: userConstants.LOGIN_SUCCESS, user } }
    function failure(error) { return { type: userConstants.LOGIN_FAILURE, error } }
}
function logout() {
    // userService.logout();
    return { type: userConstants.LOGOUT };
}

function uploadImageClear() {
    return dispatch => {
        dispatch(success());
    };
    function success(uploadImage) { return { type: userConstants.FILE_UPLOAD_CLEAR_SUCCESS, uploadImage } }
}

function creategroupClassUser(data) {
    let reqData = {
        "keyWord": "",
        "pageNo": 1,
        "size": 10
    }
    return dispatch => {
        dispatch(request());
        groupClassService.creategroupClassUser(data)
            .then(

                users => {
                    dispatch(alertActions.success("Group Class Trainer Add Successfully."));
                    dispatch(success(users));
                    dispatch(this.getGroupClassUserList(reqData));
                    dispatch(this.uploadImageClear());
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: groupClassConstants.ADD_GROUPCLASS_REQUEST } }
    function success(users) { return { type: groupClassConstants.ADD_GROUPCLASS_SUCCESS, users } }
    function failure(error) { return { type: groupClassConstants.ADD_GROUPCLASS_FAILURE, error } }
}

function updategroupClassUser(data) {
    let reqData = {
        "keyWord": "",
        "pageNo": 1,
        "size": 10
    }
    return dispatch => {
        dispatch(request());
        groupClassService.updategroupClassUser(data)
            .then(

                users => {
                    // toast("Password Updated successfully.")
                    dispatch(alertActions.success("Group Class Trainer Update Successfully."));
                    dispatch(success(users));
                    dispatch(this.getGroupClassUserList(reqData));
                    dispatch(this.uploadImageClear());

                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: groupClassConstants.UPDATE_GROUPCLASS_REQUEST } }
    function success(users) { return { type: groupClassConstants.UPDATE_GROUPCLASS_SUCCESS, users } }
    function failure(error) { return { type: groupClassConstants.UPDATE_GROUPCLASS_FAILURE, error } }
}
function updateGroupClassUserPassword(data) {
    let reqData = {
        "keyWord": "",
        "pageNo": 1,
        "size": 10
    }
    return dispatch => {
        dispatch(request());
        groupClassService.updateGroupClassUserPassword(data)
            .then(

                users => {
                    // toast("Password Updated successfully.")
                    dispatch(alertActions.success("Password Update Successfully."));
                    dispatch(success(users));
                    dispatch(this.getGroupClassUserList(reqData));
                    dispatch(this.uploadImageClear());

                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: groupClassConstants.UPDATE_GROUPCLASS_PASSWORD_REQUEST } }
    function success(users) { return { type: groupClassConstants.UPDATE_GROUPCLASS_PASSWORD_SUCCESS, users } }
    function failure(error) { return { type: groupClassConstants.UPDATE_GROUPCLASS_PASSWORD_FAILURE, error } }
}
function getAllgroupClass() {
    // console.log(" m kya aa rha h::action:::", );
    return dispatch => {
        dispatch(request());
        groupClassService.getAllgroupClass()
            .then(
                users => {
                    console.log("getAllgroupClass $$$$ action:", users);
                    dispatch(success(users));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: groupClassConstants.GETALL_GROUPCLASS_REQUEST } }
    function success(users) { return { type: groupClassConstants.GETALL_GROUPCLASS_SUCCESS, users } }
    function failure(error) { return { type: groupClassConstants.GETALL_GROUPCLASS_FAILURE, error } }
}
function getgroupClassUserById() {
    // console.log(" m kya aa rha h::action:::", );
    return dispatch => {
        dispatch(request());
        groupClassService.getgroupClassUserById()
            .then(
                users => {
                    console.log("getgroupClassUserById $$$$ action:", users);
                    dispatch(success(users));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: groupClassConstants.GET_ID_GROUPCLASS_REQUEST } }
    function success(users) { return { type: groupClassConstants.GET_ID_GROUPCLASS_SUCCESS, users } }
    function failure(error) { return { type: groupClassConstants.GET_ID_GROUPCLASS_FAILURE, error } }
}
function getGroupClassUserList(data) {
    // console.log("data m kya aa rha h::action:::", data);
    return dispatch => {
        dispatch(request());
        groupClassService.getGroupClassUserList(data)
            .then(
                users => {
                    console.log("getGroupClassUserList $$$$ action:", users);
                    dispatch(success(users));
                    dispatch(this.uploadImageClear());
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: groupClassConstants.GET_LIST_GROUPCLASS_REQUEST } }
    function success(users) { return { type: groupClassConstants.GET_LIST_GROUPCLASS_SUCCESS, users } }
    function failure(error) { return { type: groupClassConstants.GET_LIST_GROUPCLASS_FAILURE, error } }
}
function getParkingList(data) {
    // console.log("data m kya aa rha h::action:::", data);
    return dispatch => {
        dispatch(request());
        groupClassService.getParkingList(data)
            .then(
                users => {
                    console.log("getParkingList $$$$ action:", users);
                    dispatch(success(users));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: groupClassConstants.GET_LIST_PARKING_REQUEST } }
    function success(users) { return { type: groupClassConstants.GET_LIST_PARKING_SUCCESS, users } }
    function failure(error) { return { type: groupClassConstants.GET_LIST_PARKING_FAILURE, error } }
}


function deleteRestoCat(data, paginationData) {
    // let reqData = {
    //     "keyWord": "",
    //     "pageNo": 1,
    //     "size": 10
    // }
    return dispatch => {
        dispatch(request());
        groupClassService.deleteRestoCat(data)
            .then(
                users => {
                    dispatch(success(users));
                    dispatch(this.getGroupClassUserList(paginationData));

                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: groupClassConstants.DELETE_GROUPCLASS_REQUEST } }
    function success(users) { return { type: groupClassConstants.DELETE_GROUPCLASS_SUCCESS, users } }
    function failure(error) { return { type: groupClassConstants.DELETE_GROUPCLASS_FAILURE, error } }
}
function disablegroupClass(data, paginationData) {

    return dispatch => {
        dispatch(request());
        groupClassService.disablegroupClass(data)
            .then(
                users => {
                    dispatch(success(users));
                    dispatch(this.getGroupClassUserList(paginationData));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: groupClassConstants.DISABLE_GROUPCLASS_REQUEST } }
    function success(users) { return { type: groupClassConstants.DISABLE_GROUPCLASS_SUCCESS, users } }
    function failure(error) { return { type: groupClassConstants.DISABLE_GROUPCLASS_FAILURE, error } }
}
