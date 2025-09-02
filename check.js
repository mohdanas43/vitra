import axios from 'axios';

const predictProteinRequirement = async () => {
    try {
        const response = await axios.post('https://backend.vitasenseai.com/predict', {
            name: "John Doe",
            email: "johndoe@example.com",
            phone: "1234567890",
            gender: "M",
            age: 30,
            weight: 70,
            height: "5'10\"",
            activity: "Active",
            athlete: "No",
            pregnancy: "No",
            lactation: "No",
            goal: "Muscle gain",
            stress: "Moderate",
            sleep: "7-9 hrs(High)",
            allergies: "No",
            healthissues: "No",
            sunexposure: "Moderate",
            currentmedications: "No"
        });

        // Handle success
        console.log('Prediction:', response.data.prediction);
    } catch (error) {
        // Handle error
        console.error('Error during prediction request:', error.response ? error.response.data : error.message);
    }
};

predictProteinRequirement();
