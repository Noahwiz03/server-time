package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"time"
)

type TimeResponse struct {
	Utc      string `json:"utc"`
	Local    string `json:"local"`
	Unix     int64  `json:"unix"`
	Timezone string `json:"timezone"`
}

func main() {

	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintf(w, "Hello world from GfG")
	})
	http.HandleFunc("/time", func(w http.ResponseWriter, r *http.Request) {
		currentTime := time.Now()
		name, offset := currentTime.Zone()
		response := TimeResponse{
			Utc:      currentTime.UTC().Format(time.RFC3339),
			Local:    currentTime.Format(time.RFC3339),
			Unix:     currentTime.Unix(),
			Timezone: fmt.Sprintf("%s (UTC%+d)", name, offset/3600),
		}
		w.Header().Set("Content-Type", "application/json")
		w.Header().Set("Access-Control-Allow-Origin", "*")
		json.NewEncoder(w).Encode(response)
	})

	port := ":5000"
	fmt.Println("Server is running on port " + port)
	log.Fatal(http.ListenAndServe(port, nil))
}
