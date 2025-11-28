"use client";

import { Button } from "@shared/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@shared/components/ui/dialog";
import { Input } from "@shared/components/ui/input";
import { Label } from "@shared/components/ui/label";
import useModalUser from "../hooks/useModalUser";
import { FieldError } from "@shared/components/ui/field";
import { Spinner } from "@shared/components/ui/spinner";

function ModalAddUser() {
  const {
    open,
    errorValidation,
    emailPrev,
    formAction,
    isPending,
    handleCancelButton,
  } = useModalUser();

  return (
    <Dialog open={open}>
      <DialogContent className="sm:max-w-[425px]" showCloseButton={false}>
        <form action={formAction} className="space-y-5">
          <DialogHeader>
            <DialogTitle>Crear usuario</DialogTitle>
            <DialogDescription>
              Ingresa el email y pulsa el botón guardar para crear un nuevo
              usuario.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="m@example.com"
                defaultValue={emailPrev || ""}
                disabled={isPending}
                required
              />
              <FieldError>{errorValidation}</FieldError>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" onClick={handleCancelButton}>
                Cancelar
              </Button>
            </DialogClose>
            <Button
              className=" cursor-pointer"
              type="submit"
              disabled={isPending}
            >
              Crear Usuario
              {isPending && <Spinner />}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default ModalAddUser;
