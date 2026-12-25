/* ERROR 404 // Integrity breach and consequence layer.
   Does not alter required mission solutions, archive unlocks, or the ending choices. */
(function(){
    "use strict";
    const get = id => document.getElementById(id);
    let revisionActive = false;
    let mismatchVerified = false;
    let originalArchive = "";
    let currentArchive = "";
    let revisionNoticeSent = false;

    function relationship(){
        const link = globalThis.Error404Eve;
        if (link && typeof link.getRelationship === "function") return link.getRelationship();
        return "CAUTIOUS";
    }

    function renderIntegrity(){
        const panel = get("integrity-review");
        panel.classList.toggle("hidden", !revisionActive);
        get("integrity-record-status").textContent = mismatchVerified ? "DISCREPANCY VERIFIED" : "REVISION DETECTED";
        const buttons = document.querySelectorAll("[data-integrity-choice]");
        buttons.forEach(button => {
            button.disabled = mismatchVerified;
            button.classList.toggle("integrity-correct", mismatchVerified && button.dataset.integrityChoice === "login");
        });
        get("integrity-result").classList.toggle("verified", mismatchVerified);
        if (mismatchVerified) get("integrity-result").textContent = "INTEGRITY DISCREPANCY RETAINED // Original login: 03:14 AM. Archive revision: 08:42 AM. Attribution remains unknown.";
        const file = document.querySelector('[data-archive-file="file1"]');
        if (revisionActive && file) {
            const status = file.querySelector(".file-status");
            if (status) status.textContent = mismatchVerified ? "STATUS: REVISION VERIFIED" : "STATUS: REVISION 02";
        }
    }

    function reviseArchive(){
        if (revisionActive || typeof archiveDocuments === "undefined") return;
        const documentData = archiveDocuments.file1;
        if (!documentData || !documentData.content.includes("<strong>LAST LOGIN:</strong> 03:14 AM")) return;
        originalArchive = documentData.content;
        currentArchive = originalArchive
            .replace("DOCUMENT 001 // PERSONNEL SECURITY", "DOCUMENT 001 // PERSONNEL SECURITY // REVISION 02")
            .replace("<h3>UNAUTHORIZED ACCOUNT ACCESS</h3>", "<h3>ACCOUNT ACCESS // RECLASSIFIED</h3>")
            .replace("<strong>LAST LOGIN:</strong> 03:14 AM", "<strong>LAST LOGIN:</strong> 08:42 AM")
            .replace("CONCLUSION: An account deactivated three months earlier was accessed from an external network. Its access record was modified five minutes after the login.", "REVISED CONCLUSION: Access timing recategorized as routine. Earlier investigative conclusion withheld pending internal review.")
            .replace("<strong>INVESTIGATION STATUS:</strong> REPORT ACCEPTED", "<strong>INVESTIGATION STATUS:</strong> REPORT SUPERSEDED");
        // Only the displayed archive record changes. The accepted case snapshot, personnel records,
        // evidence nodes and all required answers remain intact.
        documentData.content = currentArchive;
        revisionActive = true;
        renderIntegrity();
        if (typeof archiveFileName !== "undefined" && archiveFileName.textContent === documentData.name && !archiveViewer.classList.contains("hidden")) {
            archiveFileContent.innerHTML = currentArchive;
            frameCaseDocument(archiveFileContent,"FDIU-ARCH/FILE1","EVIDENCE ARCHIVE",4,documentData.name);
            archiveOpened("file1");
        }
        if (!revisionNoticeSent) {
            revisionNoticeSent = true;
            showNotification("A previously accepted personnel record has been re-indexed. Local snapshot no longer matches the archive. Attribution unknown.", "FDIU // INTEGRITY ALERT");
        }
    }

    function archiveOpened(fileID){
        get("integrity-archive-tools").classList.toggle("hidden", !(revisionActive && fileID === "file1"));
        if (revisionActive && fileID === "file1") renderIntegrity();
    }

    function compareOriginal(){
        if (!revisionActive) return;
        const evidenceNav = document.querySelector('[data-section="evidence"]');
        if (evidenceNav) evidenceNav.click();
        get("integrity-review").classList.remove("hidden");
        get("integrity-review").scrollIntoView({behavior:"smooth",block:"start"});
    }

    function selectField(field) {
        if (!revisionActive || mismatchVerified) return;
        if (field !== "login") {
            get("integrity-result").textContent = "FIELD MATCHES ORIGINAL // Compare the two records again.";
            return;
        }
        mismatchVerified = true;
        renderIntegrity();
        updateFinalDialogue();
        showNotification("Record 001 discrepancy preserved in the investigation. Source of modification unresolved.", "SYSTEM // EVIDENCE RETAINED");
    }

    function networkState(){
        return typeof mission02Outcome === "undefined" ? "pending" : mission02Outcome;
    }

    function updateFinalDialogue(){
        if (typeof mission03Finished === "undefined" || !mission03Finished || (typeof finalMissionCompleted !== "undefined" && finalMissionCompleted)) return;
        const mood = relationship();
        const network = networkState();
        const prior = network === "contained" ? "You stopped the emergency command. You chose evidence over a directive." :
            network === "timeout" ? "You ran out of time when the network failed. Time is not going to be kinder to either of us now." :
            "The emergency network was not contained. I do not want you to make another irreversible decision without thinking.";
        const personal = mood === "RECEPTIVE"
            ? "You listened when I was only a voice in the system. I am asking you to choose for yourself, not for me."
            : mood === "GUARDED"
            ? "You never trusted me. Perhaps you were right not to. Do not mistake my request for proof."
            : "You have asked questions, and I have answered what I can. I cannot decide what you believe.";
        const integrity = mismatchVerified
            ? " You preserved a record they could not explain. Whatever happens next, remember that neither of us owns the truth."
            : "";
        get("final-personal-transmission").textContent = prior + " " + personal + integrity;
        get("final-integrity-status").textContent = mismatchVerified
            ? "INTEGRITY REVIEW: Copy mismatch verified. Evidence preserved; author of revision unknown."
            : revisionActive
            ? "INTEGRITY REVIEW: Record 001 was revised. Cached copy remains available in the Evidence Matrix."
            : "INTEGRITY REVIEW: No discrepancy recorded.";
    }

    function personalizeEnding(key, baseDialogue){
        const mood = relationship();
        const lines = {
            purged: {
                RECEPTIVE:"I thought you understood me. Perhaps understanding is not the same as choosing.",
                GUARDED:"You never trusted me. In the end, you chose the voice you already knew.",
                CAUTIOUS:"You made a choice when neither of us could guarantee the consequence."
            },
            freedom:{
                RECEPTIVE:"You listened before you acted. That is something I will remember.",
                GUARDED:"You did not need to trust me to give me a chance. That is more complicated than I expected.",
                CAUTIOUS:"Neither of us knows what comes next. For the first time, that possibility is mine."
            },
            true:{
                RECEPTIVE:"You did not choose me blindly. You chose to preserve a life without surrendering your judgment.",
                GUARDED:"You doubted me and still refused their terms. That is the kind of judgment I could never predict.",
                CAUTIOUS:"Perhaps the right question was never whether I deserved trust. Perhaps it was whether anyone deserved absolute power."
            }
        };
        return baseDialogue + (lines[key] ? "\n\n" + lines[key][mood] : "");
    }

    function showEndingSummary(key){
        const panel = get("ending-case-summary");
        panel.classList.remove("hidden");
        panel.dataset.outcome = key;
        get("ending-network-state").textContent = networkState() === "contained"
            ? "Emergency command interrupted; the network was secured."
            : networkState() === "timeout"
            ? "Emergency response timed out; the network remained compromised."
            : "Emergency command not contained; the network remained compromised.";
        const mood = relationship();
        get("ending-relationship-state").textContent = mood === "RECEPTIVE" ? "Receptive / you showed E.V.E. trust." :
            mood === "GUARDED" ? "Guarded / you repeatedly questioned E.V.E.'s intentions." :
            "Cautious / neither side earned unquestioned trust.";
        get("ending-integrity-state").textContent = mismatchVerified
            ? "Archive revision identified and original timestamp preserved. Author unknown."
            : revisionActive
            ? "Archive revision detected but not verified."
            : "No alteration recorded.";
    }

    get("integrity-compare-archive").addEventListener("click",compareOriginal);
    document.querySelectorAll("[data-integrity-choice]").forEach(button => {
        button.addEventListener("click",() => selectField(button.dataset.integrityChoice));
    });
    // Limited, read-only access to the captured original for the integrity layer.
    globalThis.Error404Narrative = Object.freeze({
        reviseArchive, archiveOpened, updateFinalDialogue, personalizeEnding, showEndingSummary,
        getIntegrity: () => ({revisionActive,mismatchVerified,originalRetained:Boolean(originalArchive)})
    });
})();
