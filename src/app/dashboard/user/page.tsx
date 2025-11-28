import ButtonAddUser from "@modules/dashboard/user/components/button-add-user";
import UserList from "@modules/dashboard/user/components/user-list";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@shared/components/ui/card";
import { Separator } from "@shared/components/ui/separator";

function UserPage() {
  return (
    <section className="p-5">
      <Card>
        <CardHeader>
          <CardTitle className=" text-2xl">Modulo de Usuarios</CardTitle>
          <CardAction>
            <ButtonAddUser />
          </CardAction>
        </CardHeader>
        <Separator className="-mt-2" />
        <CardContent>
          <UserList />
        </CardContent>
      </Card>
    </section>
  );
}

export default UserPage;
