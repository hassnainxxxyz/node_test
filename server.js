// server.js

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

// Setup
const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve static files (if needed)
app.use(express.static('public'));

// Socket.IO logic
// io.on('connection', (socket) => {
//     console.log('A user connected:', socket.id);







    // socket.on('chat message', (msg) => {
    //     console.log('Message:', msg);
    //     io.emit('chat message', msg); // Broadcast to all clients
    // });
    //
    // socket.on('disconnect', () => {
    //     console.log('User disconnected:', socket.id);
    // });








// });







const config = require('./config/config');


const createWorkers = require('./create_workers');


let workers = null;
let router = null;
const initMediaSoup = async() => {

    workers = await createWorkers();

    router = await workers[0].createRouter({
        mediaCodecs: config.routerMediaCodecs,


    });







};



initMediaSoup();







io.on('connect',socket => {

    let thisClientProducerTransport = null;



    console.log('server connect');

        socket.on('getRtpCap', ack => {


            ack(router.rtpCapabilities);


        });



    socket.on('create-producer-transport', async ack => {

        thisClientProducerTransport = await router.createWebRtcTransport({
            enableUdp: true,
            enableTcp: true,
            preferUdp: true,
            listenInfos: [

                {
                    protocol: 'udf',
                    ip: '127.0.0.1',
                },

                {
                    protocol: 'tcp',
                    ip: '127.0.0.1',
                },



            ],

        });


        const clientTransportParams =
            {
                id: thisClientProducerTransport.id,
                iceParameters: thisClientProducerTransport.iceParameters,
                iceCandidates: thisClientProducerTransport.iceCandidates,
                dtlsParameters: thisClientProducerTransport.dtlsParameters,



            };













        ack(clientTransportParams);


    });
















} );





// Start server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
