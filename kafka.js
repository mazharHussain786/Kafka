// const { Kafka } = require('kafkajs')
import { Kafka } from "kafkajs"

export const kafka = new Kafka({
    clientId: 'my-app',
    brokers: ['172.25.176.1:9092'],
})