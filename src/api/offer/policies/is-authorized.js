module.exports = async (policyContext, config, { strapi }) => {
    const requesterId = policyContext.state.user.id;
    const offerId = policyContext.request.params.id;
    console.log(offerId);
    const offer = await strapi.entityService.findOne("api::offer.offer", offerId, {populate: ["owner"] });
    console.log(offer);


    if (requesterId === offer.owner.id) {
        return true;
    } else {
        return false;
    }
}; 

/*
module.exports = async (policyContext, config, { strapi }) => {
    const requesterId = policyContext.state.user.id;

if (policyContext.request.params.id) {
    const offerId = policyContext.request.params.id;
    console.log(offerId);
    const offer = await strapi.entityService.findOne("api::offer.offer", offerId, {populate: ["owner"] });
    console.log(offer);
    if (requesterId === offer.owner.id) {
        return true;
    } else {
        return false;
    }
} 
} else {
    const ownerId = JSON.parse(policyContext.request.body.data).owner;
    console.log(ownerId);
    if(requesterId !== ownerId){
        return false;
    } else {
        return true;
        }
    }


}:
*/