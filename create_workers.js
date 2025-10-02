
const os = require('os');


const totalThreads = os.cpus().length;


const mediaSoup = require('mediasoup');


const config = require('./config/config');






const createWorkers = async() => {


    return new Promise( async(resolve, reject) => {

          let workers = [];



          for(let i=0; i<totalThreads; i++) {

              const worker = await mediaSoup.createWorker({

                  'rtcMinPort': config.workerSettings.rtcMinPort,
                  'rtcMaxPort': config.workerSettings.rtcMaxPort,
                  'logLevel': config.workerSettings.logLevel,
                  'logTags': config.workerSettings.logTags,



              });



              worker.on('died', e => {

                  console.log('worker has died');

                  process.exit(1);



              });



              workers.push(worker);





          }













        resolve(workers);


    });

};



module.exports =  createWorkers;














