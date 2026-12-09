interface CardProps {
    name: string;
    price: number;
    isSpecial?: boolean;
}

export function Cards({name, price, isSpecial= false }: CardProps) {
    return (
        <>
        <div className="card">
            <h3>{name}</h3>
            <p>Price: ${price}</p>
            {isSpecial && <p className="special">This is a special card!</p>}
        </div>

        </>
    )
}