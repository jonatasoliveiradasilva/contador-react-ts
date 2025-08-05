import { useEffect, useState } from "react";

import Contador from "../src/components/contador/contador";

const App: React.FC = () => {

    const [valor, setValor] = useState<number>(0);

    const aumentar = () => setValor(valor + 1);
    const diminuir = () => setValor(valor - 1);

    const resetar = () => setValor(0);

    useEffect(() => {
        if (valor < 0) {
            setValor(0);
        }
    }, [valor]);

    return (
        <>
            <Contador valor={valor} />
            <button onClick={aumentar}>Aumentar</button>
            <button onClick={diminuir}>Diminuir</button>
            <button onClick={resetar}>Resetar</button>
        </>
    );
}

export default App;
