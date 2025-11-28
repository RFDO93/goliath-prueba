import { Dialog, DialogContent } from "@shared/components/ui/dialog";
import { Spinner } from "@shared/components/ui/spinner";

function LoadingDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="sm:max-w-[425px] flex flex-col justify-center items-center py-10"
        showCloseButton={false}
      >
        <Spinner className=" size-20" />
        <p>Cargando...</p>
      </DialogContent>
    </Dialog>
  );
}

export default LoadingDialog;
