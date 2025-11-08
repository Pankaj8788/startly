import React, { useState, useRef, useEffect } from "react";

const DiscoverAvdmButton = ({ isOpen }) => {
    const [deviceInfo, setDeviceInfo] = useState("");
    const [isDiscovering, setIsDiscovering] = useState(false);
    const statusLabelRef = useRef(null);
    const ddlAVDMRef = useRef(null);
    const finalUrlRef = useRef("");

    const discoverAvdm = async () => {
        if (isDiscovering) return;
        setIsDiscovering(true);
        let successFlag = 0;
        let primaryUrl = window.location.protocol === "https:" ? "https://127.0.0.1:" : "http://127.0.0.1:";

        if (ddlAVDMRef.current) ddlAVDMRef.current.innerHTML = "";

        for (let i = 11100; i <= 11120; i++) {
            try {
                const response = await fetch(primaryUrl + i.toString(), {
                    method: "RDSERVICE",
                    mode: "cors",
                    headers: { "Content-Type": "text/xml; charset=utf-8" },
                });

                if (!response.ok) continue;

                const data = await response.text();
                const parser = new DOMParser();
                const xmlDoc = parser.parseFromString(data, "text/xml");

                const status = xmlDoc.querySelector("RDService")?.getAttribute("status");
                const info = xmlDoc.querySelector("RDService")?.getAttribute("info");

                if (info?.includes("Mantra")) {
                    setDeviceInfo(data);
                    finalUrlRef.current = primaryUrl + i;

                    if (ddlAVDMRef.current) {
                        const option = document.createElement("option");
                        option.value = i.toString();
                        option.textContent = `(${status}) ${info}`;
                        ddlAVDMRef.current.appendChild(option);
                    }
                    successFlag = 1;
                    alert("RDSERVICE Discovered Successfully");
                    break;
                }
            } catch (error) {
                console.error("Error discovering AVDM:", error);
            }
        }

        if (successFlag === 0) {
            alert("Connection failed. Please try again.");
        } else {
            await deviceInfoAvdm(); // Fetch device info after successful discovery
        }

        setIsDiscovering(false);
    };

    const deviceInfoAvdm = async () => {
        if (!finalUrlRef.current) {
            alert("Please discover AVDM first.");
            return;
        }

        try {
            const response = await fetch(finalUrlRef.current, {
                method: "DEVICEINFO",
                mode: "cors",
                headers: { "Content-Type": "text/xml; charset=utf-8" },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            const data = await response.text();
            setDeviceInfo(data);
        } catch (error) {
            console.error("Error fetching device info:", error);
            alert("Failed to fetch device info. Please try again.");
        }
    };

    // Auto-discover and fetch device info when the modal opens
    useEffect(() => {
        if (isOpen) {
            discoverAvdm();
        }
    }, [isOpen]);

    return (
        <div style={{ marginTop: "20%" }}>
            <button className="btn btn-primary btn-200" onClick={discoverAvdm} disabled={isDiscovering}>
                {isDiscovering ? "Discovering..." : "Discover AVDM"}
            </button>
            <button className="btn btn-primary btn-200" onClick={deviceInfoAvdm} disabled={isDiscovering}>
                {isDiscovering ? "Discovering..." : "Device Info"}
            </button>
            <p ref={statusLabelRef}>Status: Waiting...</p>
            <select ref={ddlAVDMRef}>
                <option value="">Select AVDM</option>
            </select>
            <textarea value={deviceInfo} readOnly rows="4" cols="50" />
        </div>
    );
};

export default DiscoverAvdmButton;
