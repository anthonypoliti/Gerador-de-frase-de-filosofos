import react from "react";

export default function Phrase({ text, author }) {
    return (
        <div>
            <p>{text}</p>
            <p className="underline decoration-sky-500"><em>- {author}</em> </p>
        </div>
    );
};
