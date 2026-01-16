const itmsEvent ={
    "result": [
        {
            "eventid": 770576,
            "alerttype": 311,
            "alertname": "Vehicle Wrong Way",
            "channelid": 1,
            "channelname": "174",
            "eventlocation": "Test_APFSL",
            "eventtime": "14-01-2026 03:11:45",
            "message": "",
            "action": "",
            "snapurl": "/evidence/itms/snap/SVMEDIAS000000000000000000000001/770576.jpg",
            "clipurl": "/V1/REST/1/event/SVMEDIAS000000000000000000000001/770576/clip",
            "latitude": 0.0,
            "longitude": 0.0,
            "numberplate": "AP39QN7720",
            "speedlimit": 0,
            "speeddetected": 0,
            "vehicleColor": "Undetermined",
            "sender": "SYSTEM",
            "msId": "SVMEDIAS000000000000000000000001",
            "serverid": 1,
            "servertype": "ITMS",
            "category": "Undetermined",
            "server": {
                "_id": 1,
                "serverid": 1,
                "servername": "ITMSServer-130",
                "servertype": "ITMS",
                "primaryip": "172.16.1.130",
                "auxiliaryip": "172.16.1.130",
                "eventdisserver": [
                    "172.16.1.130",
                    "",
                    "",
                    "",
                    ""
                ]
            },
            "priority": "--",
            "eventDuration": 0,
            "cameraStatus": 0,
            "ocrConfidence": 99,
            "lpSignature": 0,
            "lpStandard": 0
        }
    ],
    "code": 2000,
    "message": "Successfully Retrieved!",
    "status": 200,
    "description": "OK",
    "uri": ""
}


const ivmsEvent ={
    "result": [
        {
            "eventid": 770576,
            "alerttype": 311,
            "alertname": "Vehicle Wrong Way",
            "channelid": 1,
            "channelname": "174",
            "eventlocation": "Test_APFSL",
            "eventtime": "14-01-2026 03:11:45",
            "message": "",
            "action": "",
            "snapurl": "/evidence/itms/snap/SVMEDIAS000000000000000000000001/770576.jpg",
            "clipurl": "/V1/REST/1/event/SVMEDIAS000000000000000000000001/770576/clip",
            "latitude": 0.0,
            "longitude": 0.0,
            "numberplate": "AP39QN7720",
            "speedlimit": 0,
            "speeddetected": 0,
            "vehicleColor": "Undetermined",
            "sender": "SYSTEM",
            "msId": "SVMEDIAS000000000000000000000001",
            "serverid": 1,
            "servertype": "IVMS",
            "category": "Undetermined",
            "server": {
                "_id": 1,
                "serverid": 1,
                "servername": "ITMSServer-130",
                "servertype": "ITMS",
                "primaryip": "172.16.1.130",
                "auxiliaryip": "172.16.1.130",
                "eventdisserver": [
                    "172.16.1.130",
                    "",
                    "",
                    "",
                    ""
                ]
            },
            "priority": "--",
            "eventDuration": 0,
            "cameraStatus": 0,
            "ocrConfidence": 99,
            "lpSignature": 0,
            "lpStandard": 0
        }
    ],
    "code": 2000,
    "message": "Successfully Retrieved!",
    "status": 200,
    "description": "OK",
    "uri": ""
}

module.exports = {
    itmsEvent,
    ivmsEvent
}