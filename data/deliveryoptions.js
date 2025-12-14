export const DeliveryOptions=[
    {
        id:'1',
        DeliveryDays:7,
        Price:0
    },
    {
        id:'2',
        DeliveryDays:3,
        Price:499
    },
    {
        id:'3',
        DeliveryDays:1,
        Price:999
    }
]

export function GetDeliveryOption(id){
    return DeliveryOptions.find((p)=>p.id===id)
}