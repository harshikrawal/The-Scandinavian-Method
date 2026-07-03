import dynamic from "next/dynamic"
import React, { useCallback } from "react"
import "suneditor/dist/css/suneditor.min.css"

const SunEditor = dynamic(() => import("suneditor-react"), {
  ssr: false
})

export default function Editor({
  title,
  placeholder,
  value,
  height,
  handler
}: {
  title?: string
  placeholder?: string
  value: string
  height?: string
  handler: (value: string) => void
}) {
  const onDataChange = useCallback((content) => {
    handler(content)
  }, [])

  return (
    <div className="grid w-full grid-cols-1">
      {title && <div className="w-full text-16 text-grey-med">{title}</div>}
      <SunEditor
        setOptions={{
          buttonList: [
            ["font", 'fontSize', 'formatBlock'],
            ['paragraphStyle', 'blockquote'],
            ["bold", "underline", "italic", "strike"],
            ["subscript", "superscript"],
            ["removeFormat", "undo", "redo"],
            ["fontColor", "hiliteColor"],
            ['table', 'link', 'image', 'video'],
            ["lineHeight"],
            ["paragraphStyle"],
            ["textStyle"],
            ["indent", "outdent"],
            ["align"],
            ["list"],
            ["horizontalRule"],
            ["table"],
            ["link"],
            ["fullScreen"],
            ["showBlocks"],
            ["codeView"],
            ["preview"],
            ["print"]
          ]
        }}
        defaultValue={value}
        height={height ? height : "500px"}
        placeholder={placeholder ? placeholder : `Start typing...`}
        onChange={onDataChange}
      />
    </div>
  )
}
