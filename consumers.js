const kafka=require('./kafka.js').kafka


const init=async()=>
{
    const consumer=kafka.consumer({groupId: 'user-1'})

    await consumer.connect()

   await consumer.subscribe({topic:"rider-updates",fromBeginning:true})

   await consumer.run({
         eachMessage: async ({ topic, partition, message }) => {
            console.log(`Received message: ${message.value.toString()} from topic: ${topic} partition: ${partition}`)
   }})

}

init()