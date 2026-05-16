import Card from "./Card.tsx"

function StatusContainer() {

    return (
<main>
    <header></header>
    <section className="AvailableAssets">
    <Card id={''} assetName={''} laboratorycode={''} isAssigned={false} capacityhours={0}></Card>
    </section>
    <section>

    </section>
</main> 
        )   
}

export default StatusContainer
