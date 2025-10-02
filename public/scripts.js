let socket = null;
let device = null;
let localStream = null;
let producerTransport = null;




const initConnect  = () => {


    socket = io('http://localhost:3000');



         addSocketListeners();


};





const deviceSetup = async() => {

        device =  new mediasoupClient.Device();
         const routerRtpCapabilities  = await socket.emitWithAck('getRtpCap');
        await device.load({
           routerRtpCapabilities,
        });


        console.log(device.loaded);


        deviceButton.disabled = true;

        createProdButton.disabled = false;




};






const createProducer = async() => {





    try {


        localStream =
            await navigator.mediaDevices.getUserMedia({
                video: true,
                audio: true,
            });



        localVideo.srcObject = localStream;
    } catch(err) {
        console.log(err);

    }





    const data = await socket.emitWithAck('create-producer-transport');



    console.log(data);






























};

















function addSocketListeners() {

    socket.on('connect', () => {
          connectButton.innerHeight = 'Connected';
          deviceButton.disabled = false;





        console.log('on connect');


    } );





}












