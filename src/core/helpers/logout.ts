import { cookies } from "next/headers";

export const logoutSession = async () => {
  const cookiesStore = await cookies();
  cookiesStore.delete("auth_token");
};
