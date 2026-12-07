
export default function EditAvatar() {
  return (
    <form className="popup__form" id="avatar-form">
      <input
        className="popup__input popup__input_type_avatar"
        name="avatar"
        placeholder="Link da nova foto"
        type="url"
        required
        id="avatar-link"
      />
      <span className="popup__input-error" id="avatar-link-error"></span>

      <button className="button popup__button" type="submit">
        Salvar
      </button>
    </form>
  );
}
