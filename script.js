

        // GET HTML ELEMENTS
        const inputText = document.getElementById("inputText");
        const outputText = document.getElementById("outputText");

        const extractBtn = document.getElementById("extractBtn");
        const clearBtn = document.getElementById("clearBtn");
        const copyBtn = document.getElementById("copyBtn");
        const downloadBtn = document.getElementById("downloadBtn");

        const emailCount = document.getElementById("emailCount");
        const message = document.getElementById("message");


        // 1. EXTRACT EMAILS
        extractBtn.addEventListener("click", function () {

            const text = inputText.value;

            const emailPattern =
                /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+/g;

            const foundEmails = text.match(emailPattern) || [];

            // REMOVE DUPLICATES
            const uniqueEmails = [
                ...new Set(
                    foundEmails.map(email => email.toLowerCase())
                )
            ];

            // DISPLAY RESULTS
            outputText.value = uniqueEmails.join("\n");

            emailCount.textContent =
                uniqueEmails.length + " Emails";

            message.textContent = uniqueEmails.length > 0
                ? "Success! Emails extracted successfully."
                : "No email addresses found.";

        });


        // 2. CLEAR ALL
        clearBtn.addEventListener("click", function () {

            inputText.value = "";
            outputText.value = "";

            emailCount.textContent = "0 Emails";
            message.textContent = "";

        });


        // 3. COPY EMAILS
        copyBtn.addEventListener("click", async function () {

            if (!outputText.value) {
                message.textContent = "No emails available to copy.";
                return;
            }

            try {

                await navigator.clipboard.writeText(
                    outputText.value
                );

                message.textContent =
                    "Emails copied successfully!";

            } catch (error) {

                message.textContent =
                    "Copy failed. Please copy manually.";

            }

        });


        // 4. DOWNLOAD EMAILS
        downloadBtn.addEventListener("click", function () {

            if (!outputText.value) {
                message.textContent =
                    "No emails available to download.";
                return;
            }

            const file = new Blob(
                [outputText.value],
                { type: "text/plain" }
            );

            const link = document.createElement("a");

            const url = URL.createObjectURL(file);

            link.href = url;
            link.download = "extracted-emails.txt";

            document.body.appendChild(link);
            link.click();
            link.remove();

            URL.revokeObjectURL(url);

            message.textContent =
                "Your email list has been downloaded!";

        });

   