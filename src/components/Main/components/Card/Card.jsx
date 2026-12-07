
import ImagePopup from '../Popup/components/ImagePopup/ImagePopup'
import RemoveCard from '../Popup/components/RemoveCard/RemoveCard'

export default function Card(props) {
  const { name, link, isLiked } = props.card
  const { handleOpenPopup } = props

  const imageComponent = {
    children: <ImagePopup card={props.card} />,
  }
  const removeCard = {
    title: 'Tem certeza?',
    children: <RemoveCard />,
  }
  return (
    <li className="card">
      <img
        className="card__image"
        src={link}
        alt={name}
        onClick={() => handleOpenPopup(imageComponent)}
      />

      <button
        aria-label="Excluir cartão"
        className="card__delete-button"
        type="button"
        onClick={() => handleOpenPopup(removeCard)}
      ></button>

      <div className="card__description">
        <h2 className="card__title">{name}</h2>

        <button
          aria-label="Curtir cartão"
          type="button"
          className={`card__like-button ${isLiked ? 'card__like-button_is-active' : ''
            }`}
        ></button>
      </div>
    </li>
  )
}
