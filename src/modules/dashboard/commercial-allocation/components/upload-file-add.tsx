"use client";
import { Field, FieldLabel, FieldSet } from "@shared/components/ui/field";

import { Upload, X } from "lucide-react";

import {
  FileUpload,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDelete,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadList,
  FileUploadTrigger,
} from "@shared/components/ui/file-upload";
import { Button } from "@shared/components/ui/button";
import { useCallback, useState } from "react";
import { toast } from "sonner";

function UploadFileAdd() {
  const [files, setFiles] = useState<File[]>([]);

  const onFileReject = useCallback((file: File, message: string) => {
    toast(message, {
      description: `"${
        file.name.length > 20 ? `${file.name.slice(0, 20)}...` : file.name
      }" has been rejected`,
    });
  }, []);

  return (
    <FieldSet>
      <Field>
        <FieldLabel htmlFor="checkout-7j9-card-name-43j">
          Cargar archivo booking
        </FieldLabel>
        <FileUpload
          maxFiles={1}
          maxSize={5 * 1024 * 1024}
          value={files}
          onValueChange={setFiles}
          onFileReject={onFileReject}
          accept={".csv"}
        >
          <FileUploadDropzone>
            <div className="flex flex-col items-center gap-1">
              <div className="flex items-center justify-center rounded-full border p-2.5">
                <Upload className="size-6 text-muted-foreground" />
              </div>
              <p className="font-medium text-sm">
                Arrastre y suelte archivos aquí
              </p>
              <p className="text-muted-foreground text-xs">
                O haga clic para buscar
              </p>
            </div>
            <FileUploadTrigger asChild>
              <Button variant="outline" size="sm" className="mt-2 w-fit">
                Buscar archivos
              </Button>
            </FileUploadTrigger>
          </FileUploadDropzone>
          <FileUploadList>
            {files.map((file, index) => (
              <FileUploadItem key={index} value={file}>
                <FileUploadItemPreview />
                <FileUploadItemMetadata />
                <FileUploadItemDelete asChild>
                  <Button variant="ghost" size="icon" className="size-7">
                    <X />
                  </Button>
                </FileUploadItemDelete>
              </FileUploadItem>
            ))}
          </FileUploadList>
        </FileUpload>
      </Field>
    </FieldSet>
  );
}

export default UploadFileAdd;
