import React from "react";

class PrimerComponente extends React.Component{
    render() {
        return (
            <h1>Hola, soy un componente llamado PrimerComponente </h1>
        );
    }
}

export default PrimerComponente; // esto nos permite utilizarlo en otros archivos, como por ejemplo en App.js