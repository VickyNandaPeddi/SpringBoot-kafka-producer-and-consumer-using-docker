$headers = @{}
$headers.Add("Origin", "http://localhost:5173")
$headers.Add("Content-Type", "application/json")

echo "Test 1: With Origin localhost:5173"
try {
    $response = Invoke-WebRequest -Uri "http://localhost:8080/api/messages" -Method POST -Body "test message" -Headers $headers -ErrorAction Stop
    echo "Status: $($response.StatusCode)"
} catch {
    echo "Error: $($_.Exception.Message)"
    if ($_.Exception.Response) {
        echo "Status: $($_.Exception.Response.StatusCode)"
    }
}

echo "`nTest 2: Without Origin (Direct)"
try {
    $response = Invoke-WebRequest -Uri "http://localhost:8080/api/messages" -Method POST -Body "test message" -ContentType "text/plain" -ErrorAction Stop
    echo "Status: $($response.StatusCode)"
} catch {
    echo "Error: $($_.Exception.Message)"
    if ($_.Exception.Response) {
        echo "Status: $($_.Exception.Response.StatusCode)"
    }
}
