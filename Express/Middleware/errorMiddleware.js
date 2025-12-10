export const errorHandler = (err, req, res, next) => {
    // If the status is 200 (OK), set it to 500 (server error) because something clearly went wrong
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode 
    res.status(statusCode);
    res.json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack
    })
};