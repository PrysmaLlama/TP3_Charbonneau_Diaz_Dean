// David Diaz

export default function InfoBox( props ) {
    return (
        <div className="boxInfo">
            {props.image && <img className="infoImage" src="public/quasar.png" alt= 'quasar' />}
            <div className="spaceInfo">
                 <h2>{props.title}</h2>
                 <p>{props.description}</p>
            </div>
           
        </div>
    )
}