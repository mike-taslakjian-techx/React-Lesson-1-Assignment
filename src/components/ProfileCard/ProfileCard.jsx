import "./profileCard.css";

const ProfileCard = (props) => {
    const { imageUrl, title, name } = props;

    return (
        <div className="card">
            <img src={imageUrl} alt={`${name}'s profile picture`} />
            <div>
                <h1>{name}</h1>
                <p>{title}</p>
            </div>
       </div>
    )
};

export { ProfileCard }