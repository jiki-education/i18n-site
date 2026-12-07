// The translation review site has closed. Every request goes to Jiki itself.
export default {
  fetch() {
    return Response.redirect("https://jiki.io/", 301);
  },
};
