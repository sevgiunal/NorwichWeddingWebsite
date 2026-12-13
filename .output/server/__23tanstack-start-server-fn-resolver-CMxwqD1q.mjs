//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-CMxwqD1q.js
var manifest = {
	"b1636011dbc03cbb82ba8a710d65f8ef43ba29fd0deb0b3174f62146fb9905b8": {
		functionName: "saveRsvp_createServerFn_handler",
		importer: () => import("./_ssr/rsvp.functions-ChU4nCzh.mjs")
	},
	"cdc09b8ece6a8a357af5df852fec7fa03c813b0599c939f62df74a01247ccd52": {
		functionName: "createPhotoSubmissionUpload_createServerFn_handler",
		importer: () => import("./_ssr/photo.functions-BjFczOeD.mjs")
	},
	"d109a735ba243e2f068f907ec176baba767ba3ae8bd047f48ff8a669cdf6d410": {
		functionName: "finishPhotoSubmissionUpload_createServerFn_handler",
		importer: () => import("./_ssr/photo.functions-BjFczOeD.mjs")
	},
	"e34e407991a0f7ed15bdca3c6153a511f5471b0ffc28793a13a1dab59c759a6d": {
		functionName: "readRsvp_createServerFn_handler",
		importer: () => import("./_ssr/rsvp.functions-ChU4nCzh.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ??= await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
