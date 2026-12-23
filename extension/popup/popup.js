const extensionApi = globalThis.browser ?? globalThis.chrome;

const runButton = document.getElementById("run-extension");
const status = document.getElementById("status");

runButton.addEventListener("click", async () => {
	runButton.disabled = true;
	status.textContent = "Running…";

	try {
		const [tab] = await extensionApi.tabs.query({
			active: true,
			currentWindow: true
		});

		if (tab?.id === undefined) {
			throw new Error("No active tab was found.");
		}

		await extensionApi.scripting.executeScript({
			target: { tabId: tab.id },
			files: [extensionApi.runtime.getURL("contentScript.js")]
		});

		status.textContent = "Extension is running on this page.";
	} catch (error) {
		status.textContent = "Could not run on this page. Try a regular website tab.";
		console.error("Failed to run extension on the active tab:", error);
	} finally {
		runButton.disabled = false;
	}
});
