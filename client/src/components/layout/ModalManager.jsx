import { useModal } from "../context/ModalContext";
import TodoForm from "../todos/TodoForm";
import NoteModal from "../Notes/NoteModal";
import ViewModal from "../Modals/ViewModal";
import styles from "../../styles/modal.module.css";

const ModalManager = () => {
  const { activeModal, closeModal, modalData } = useModal();

  switch (activeModal) {
    case "create-todo":
    case "edit-todo": {
      const isEditing = activeModal === "edit-todo";

      return (
        <>
          <div className={styles.modal_overlay} onClick={closeModal} />

          <div className={styles.modal}>
            <TodoForm
              key={activeModal}
              mode={isEditing ? "edit" : "create"}
              initialData={isEditing ? modalData : undefined}
              onSubmit={
                isEditing
                  ? (data) => modalData.onTodoUpdated(modalData._id, data)
                  : modalData.onCreate
              }
              onClose={closeModal}
            />

            <button className={styles.close_btn} onClick={closeModal}>
              X
            </button>
          </div>
        </>
      );
    }

    case "view-todo":
      return (
        <ViewModal
          todo={modalData}
          closeModal={closeModal}
          onEdit={modalData?.onEdit}
        />
      );

    case "create-note":
      return <NoteModal onClose={closeModal} onCreate={modalData?.onCreate} />;

    default:
      return null;
  }
};

export default ModalManager;
