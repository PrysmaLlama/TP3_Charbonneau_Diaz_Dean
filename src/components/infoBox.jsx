// David Diaz

export default function InfoBox( props ) {
    return (
        <div className="boxInfo">
            <h2>{props.title}</h2>
            <p>{props.description}</p>
        </div>
    )
}