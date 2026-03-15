async function predictDisease() {
    const resultDiv = document.getElementById("result");
    const selectedSymptoms = [];

    document.querySelectorAll('input[type="checkbox"]:checked').forEach(cb => {
        selectedSymptoms.push(cb.value);
    });

    if (selectedSymptoms.length === 0) {
        resultDiv.innerHTML = '<div class="error">Please select at least one symptom.</div>';
        return;
    }

    resultDiv.innerHTML = '<p>Processing...</p>';

    try {
        const response = await fetch("http://127.0.0.1:3000/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                symptoms: selectedSymptoms
            })
        });

        if (!response.ok) {
            throw new Error('Failed to connect to the server');
        }

        const data = await response.json();
        resultDiv.innerHTML = "";

        if (data.top_diseases.length === 0) {
            resultDiv.innerHTML = '<p>No matches found.</p>';
            return;
        }

        data.top_diseases.forEach(d => {
            const resultItem = document.createElement("div");
            resultItem.className = "result-item";
            
            resultItem.innerHTML = `
                <span class="disease-name">${d.disease}</span>
                <span class="probability">${d.probability}% Match</span>
            `;
            
            resultDiv.appendChild(resultItem);
        });
    } catch (error) {
        console.error('Error:', error);
        resultDiv.innerHTML = `
            <div class="error">
                <strong>Error:</strong> ${error.message}. <br>
                Make sure the backend server is running.
            </div>
        `;
    }
}