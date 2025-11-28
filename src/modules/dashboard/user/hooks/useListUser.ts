import { startTransition, useActionState, useEffect } from "react";
import { getDataListUser } from "@core/actions/dashboard/user-actions";

const INITIAL_USER_LIST_STATE = {
  data: [],
  success: false,
  fromAction: true,
};

const useListUser = () => {
  const [stateUserList, userListAction, pendingUserAction] = useActionState(
    getDataListUser,
    INITIAL_USER_LIST_STATE
  );

  useEffect(() => {
    startTransition(() => {
      return userListAction();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    list: stateUserList,
    pendingUserAction,
  };
};

export default useListUser;
