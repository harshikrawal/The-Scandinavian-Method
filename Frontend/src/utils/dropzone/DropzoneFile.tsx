import Image from "next/image"
import React, { useState } from "react"
// eslint-disable-next-line import/named
import { Accept, useDropzone } from "react-dropzone"
import { IoMdCloudDone } from "react-icons/io"
import { toast } from "react-toastify"

// import { resizeImage } from "@/api/integration/compress"
import { UploadType } from "@/libs/enums"
import DropzoneZone from "@/utils/dropzone/DropzoneZone"

// eslint-disable-next-line import/named
import "react-image-crop/dist/ReactCrop.css"

const DropzoneFile = ({
  file,
  setFileNew,
  type,
  accept
}: {
  file?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setFileNew: (file: any) => void
  type: UploadType
  accept?: Accept
}) => {
  const [loading, setLoading] = useState(false)

  // const [compression] = useState(false)
  const [uploading, setUploading] = useState(false)

  const onDrop = async (files: File[]) => {
    setLoading(true)
    setUploading(false)

    if (files && files.length > 0 && files[0].size > 250000000) {
      setLoading(false)
      toast.error("Uploaded file cannot be bigger than ~250MB")
      return
    }
    setFileNew(files[0])

    // let compressed: (string | File | Blob | ProgressEvent<FileReader>)[] = []

    // if (compression) {
    //   compressed = await Promise.all(files.map(async (upload: File) => resizeImage(upload).then((res) => res)))
    // } else {
    //   compressed = files
    // }

    // if (compressed && compressed.length > 0) {
    //   const reader = new FileReader()

    //   if (reader && compressed[0] instanceof Blob) {
    //     reader.readAsDataURL(compressed[0])

    //     reader.onload = () => {
    //       const result = reader.result

    //       if (result) {
    //         setFileNew(result)
    //       }
    //     }
    //   }
    // }

    setLoading(false)
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: accept
      ? accept
      : {
          "image/jpg": ["jpg"],
          "image/jpeg": ["jpeg"],
          "image/png": ["png"],
          "video/mp4": ["mp4"],
          "video/avi": ["avi"],
          "video/WebM": ["WebM"],
          "video/mov": ["mov"]
        },
    multiple: false
  })

  const onTitle = () => {
    return type === UploadType.Image ? "Image" : "Video"
  }

  return (
    <>
      {!loading ? (
        <div className="center w-full flex-wrap">
          <div className="relative w-full max-w-full" {...getRootProps()}>
            <input {...getInputProps()} />
            <div
              className={`w-full cursor-pointer rounded-8 border-1 bg-white p-14 ${
                isDragActive ? "ring-6 border-blue-dark ring-blue-dark/10" : "border-grey-light"
              }`}
            >
              {file ? (
                <div className="grid w-full grid-cols-1 gap-10">
                  <div className="center w-full">
                    <Image alt="" className="h-40 rounded-4" height={40} src={file} />
                  </div>
                  <div className="flex w-full items-center justify-center space-x-[16px]">
                    <IoMdCloudDone className="text-grey-20 text-24" />
                    <div className="text-grey-40 text-14">Uploaded {onTitle()}</div>
                  </div>
                </div>
              ) : (
                <DropzoneZone setUploading={setUploading} uploading={uploading} />
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex h-[160px] w-full items-center justify-center">
          <div className="text-grey-40 text-14 font-bold">Uploading...</div>
        </div>
      )}
    </>
  )
}

export default DropzoneFile
