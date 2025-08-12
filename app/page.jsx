import LikeButton from "./like-button";

function Header({title}) {
        return (
            <h1>{title ? title : 'Default Title'}</h1>
        );
}

function FirstDiv({pageName}){
    return (
        <p>{pageName ? pageName : 'This is the paragraph for page 1'}</p>
    );
}

export default function HomePage(){
    const list =['Lydia', 'Linda', 'Michael', 'Angelo'];
    return(
        <div>
            <h1>Can i add header here too?</h1>
                <Header title="This is when there is a value"/>
                <FirstDiv pageName="This is page one"/>
                <ul>
                    {list.map((name) => (
                        <li key={name}>{name}</li>
                    ))}
                </ul>
                <LikeButton />
        </div>
    );
}