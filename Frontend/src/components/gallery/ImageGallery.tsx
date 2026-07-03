// components/ImageGallery.tsx
import React, { useState } from "react"
import Modal from "react-modal"

import style from "./imageGallery.module.css"
const ImageGallery = ({ imageUrls }) => {
  const [modalIsOpen, setModalIsOpen] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)

  const openModal = (imageUrl) => {
    setSelectedImage(imageUrl)
    setModalIsOpen(true)
  }

  const closeModal = () => {
    setSelectedImage(null)
    setModalIsOpen(false)
  }

  return (
    <div className="flex flex-wrap justify-center">
      {imageUrls.map((url, index) => (
        <div key={index} className="m-2 cursor-pointer" onClick={() => openModal(url)}>
          <img alt={`Image ${index + 1}`} className="max-h-300 w-auto" src={url} />
        </div>
      ))}
      <Modal
        className={`${style.modalContent}`}
        isOpen={modalIsOpen}
        overlayClassName={`${style.modalOverlay}`}
        onRequestClose={closeModal}
      >
        <div className="relative">
          <button className="absolute top-2 right-2 text-black text-2xl" onClick={closeModal}>
            &times;
          </button>
          <img alt="Zoomed" className="max-w-full max-h-full" src={selectedImage} />
        </div>
      </Modal>
    </div>
  )
}

export default ImageGallery
