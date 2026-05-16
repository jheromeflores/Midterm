import { usestate } from 'react'
import { EquipmentProps } from './types/booking.ts';

function Card {equipmentProps:EquipmentProps}{
    const [assetName, setsetName] = usestate('')
    const [laboratorycode, setlaboratoryCode] = usestate('')
    const [capacityhours, setcapacityhours] = usestate('')
    const [isAssigned, setisAssigned] = usestate(false)
    const [id, setid] = usestate("0")
    const [equipmentProps, setequipmentProps] = usestate('')

return (
    <main>
        <article>AVAILABLE ASSETS</article>
        <div className = "asset">: {equipmentProps.assetName}
            <h2 className = "labCode">labcode = labcode : {equipmentProps.laboratorycode}</h2>
            <h2 className = "Time">capacityhours = capacityhours : {equipmentProps.capacityhours}</h2>
            <h2 className='assigned'>assigned = assigned : {equipmentProps.assigned}</h2>
            <h2 className = "id "    
        </div>
    </main>
)
}
