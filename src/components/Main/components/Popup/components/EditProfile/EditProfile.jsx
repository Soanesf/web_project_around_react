
export default function EditProfile() {
  return (
    <form className="popup__form" id="edit-profile-form">
      <input
        className="popup__input popup__input_type_name"
        name="name"
        placeholder="Nome"
        type="text"
        required
        minLength="2"
        maxLength="40"
        id="profile-name"
      />
      <span className="popup__input-error" id="profile-name-error"></span>

      <input
        className="popup__input popup__input_type_description"
        name="description"
        placeholder="Sobre mim"
        type="text"
        required
        minLength="2"
        maxLength="200"
        id="profile-description"
      />
      <span
        className="popup__input-error"
        id="profile-description-error"
      ></span>

      <button className="button popup__button" type="submit">
        Salvar
      </button>
    </form>
  );
}
