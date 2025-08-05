interface ContadorProps {
    valor: number;
}

const Contador: React.FC<ContadorProps> = ({ valor }) => {
    return (
        <>
            <h1>Contador: {valor}</h1>
        </>
    );
};

export default Contador;
