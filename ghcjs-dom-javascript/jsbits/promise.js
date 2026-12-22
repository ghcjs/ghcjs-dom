// Pass the outcome of a promise to the continuation of an interruptible
// foreign import, as (rejection reason or null, value).
//
// A value that is not a promise is passed on at once: a specification can
// change a method to return a promise before every browser does (WebKit's
// scrollIntoView still returns undefined).
function h$dom$awaitPromise(value, cont) {
    if(value !== null && value !== undefined && typeof value.then === 'function') {
        value.then(function(s) { cont(null, s); }, function(e) { cont(e, null); });
    } else {
        cont(null, value);
    }
}
