import { db_users } from "../src/config/db.js";

const sendSignUp = (event) => {
    event.preventDefault();

    const data = new FormData(event.target);

    const [usuarios] = db_users.query(
        "SELECT nombre from users_agreed"
    );
    console.log(usuarios);
};

const sendRegister = (event) => {
    const data = new FormData(event.target);
};


export {
    sendSignUp,
    sendRegister,
};

