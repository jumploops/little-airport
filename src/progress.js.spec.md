# progress.js

Pure browser-save domain logic. Exports emptyProgress, restoreProgress, allSessions, unfinished, selectMission and updateSession. Schema 2 converts original coral/blue rewards to collectible IDs without rewriting old sessions or notes. Invalid or unknown saves throw so the UI can preserve and export them. Switching jobs parks the active session and resumes unfinished work for the selected job; completed sessions remain archived. Updating completion adds its unique reward in the same returned progress object. Depends on missions.js and session.js. No backend, tab coordination, or cross-device synchronization.

restoreProgress repairs ordered saved letter banks in the cloned restored state. Historical event alternatives remain unchanged. Original legacy maps without a bank continue to use their safe fallback.
