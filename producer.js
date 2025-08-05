const kafka = require('./kafka.js').kafka
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});





const init = async () => {
    const producer = kafka.producer()

    await producer.connect()

    console.log("Connected to Kafka Producer")

    rl.question('Enter Prompt : ', async (Prompt) => {
        const [name, loc] = Prompt.split(' ')
        const partition = loc === 'NORTH' ? 0 : 1;
        await producer.send({

            topic: 'rider-updates',
            messages: [
                { key: 'location-update', value: JSON.stringify({ name, loc }), partition: partition },
            ],
        })
        rl.close();
        console.log("Message sent to 'rider-updates' topic")
        await producer.disconnect()
    });
}

init().then(() => console.log("Message sent successfully")).catch((err) => console.error("Error sending message:", err))