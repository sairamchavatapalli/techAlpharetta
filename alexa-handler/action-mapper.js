const actions = require('./actions/intents');

const { YesHandler } = require('./actions/yes-handler');
const { TouchHandler } = require('./actions/touch-event');
const { OrdinalHandler } = require('./actions/ordinal-handler');
const { GoBackHandler } = require('./actions/go-back');
const { MoreIntentHandler } = require('./actions/more-intent')

let actionMap = new Map();

actionMap.set('LaunchRequest', actions.LaunchHandler);
actionMap.set('MainMenuIntent', actions.MainMenuHandler);
actionMap.set('AboutUsIntent', actions.AboutUsHandler);
actionMap.set('EventsIntent', actions.EventsHandler);
actionMap.set('BlogsIntent', actions.BlogsHandler);
actionMap.set('LeadershipIntent', actions.LeadershipHandler);
actionMap.set('leaderInfoIntent', actions.LeaderInfoHandler);
actionMap.set('MembersIntent', actions.MembersHandler);
actionMap.set('HistoryIntent', actions.HistoryHandler);
actionMap.set('ContactInfoIntent', actions.ContactInfoHandler);
//NOTE: remove sponsorship section, Alexa certification team won't accept sponsorship questions

// actionMap.set('SponsorshipIntent', actions.SponsorshipIntentHandler);
// actionMap.set('CurrentSponsorsIntent', actions.CurrentSponsorsHandler);
// actionMap.set('SponsorshipOptionsIntent', actions.SponsorshipOptionsHandler);
// actionMap.set('BecomeSponsorIntent', actions.BecomeSponsorHandler);
actionMap.set('MentorsIntent', actions.MentorsHandler);
actionMap.set('FaqQuestionsIntent', actions.FaqsListHandler);
actionMap.set('FaqAnswersIntent', actions.FaqAnswersHandler);
actionMap.set('OrdinalIntent', OrdinalHandler);
actionMap.set('GoBackIntent', GoBackHandler);
actionMap.set('MoreIntent', MoreIntentHandler);
actionMap.set('AMAZON.CancelIntent', actions.CancelAndStopHandler);
actionMap.set('AMAZON.StopIntent', actions.CancelAndStopHandler);
actionMap.set('AMAZON.HelpIntent', actions.HelpHandler);
actionMap.set('AMAZON.RepeatIntent', actions.RepeatHandler);
actionMap.set('AMAZON.NoIntent', actions.NoHandler);
actionMap.set('AMAZON.YesIntent', YesHandler);
actionMap.set('AMAZON.FallbackIntent', actions.FallbackHandler);
actionMap.set('Alexa.Presentation.APL.UserEvent', TouchHandler)

module.exports = actionMap