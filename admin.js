const kafka=require('./kafka.js').kafka


const init = async () => {
    const admin = kafka.admin()

    await admin.connect()

    console.log("Connected to Kafka Admin")

    await admin.createTopics({
        topics: [
            {
                topic: "rider-updates",
                numPartitions: 2

            }
        ]
    })
    console.log("Topic 'rider-updates' created")

    await admin.disconnect()
    console.log("Disconnected from Kafka Admin")
}

init().then(() => console.log("admin created the topic : complete")).catch((err) => console.error("Error creating topic:", err))