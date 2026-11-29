export const PUZZLES = [
    {
        "slug": "reading-room",
        "title": "The Quiet Reading Room",
        "category": "Library life",
        "prompt": "A book club found three replies detached from the comments they answered. Rebuild the conversation before the library closes.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/papertrail",
                "text": "The west reading lamp flickers only when the old radiator kicks on."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/quietplease",
                "text": "The poetry shelf was moved beside the window during yesterday's cleaning."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/cardcatalogue",
                "text": "The return slot is jammed; staff are collecting books at the front desk."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "That explains why the light blinked exactly when the heat came on.",
                "answer": "a",
                "explanation": "It refers to the lamp and radiator switching together."
            },
            {
                "id": "r2",
                "text": "So the new spot should get afternoon sun without blocking the aisle.",
                "answer": "b",
                "explanation": "It follows up on the shelf's new position beside the window."
            },
            {
                "id": "r3",
                "text": "I'll take my stack to the desk instead of trying the slot again.",
                "answer": "c",
                "explanation": "It responds to the jammed return slot and temporary desk collection."
            }
        ]
    },
    {
        "slug": "ferry-lost-found",
        "title": "The Ferry Lost-and-Found",
        "category": "Local travel",
        "prompt": "Three passengers are trying to identify a lost umbrella. The replies were shuffled away from the comments that explain them.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/lastferry",
                "text": "The 8:10 boat left from the south pier, not the usual north gate."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/raincheck",
                "text": "The umbrella has a wooden hook handle and a small yellow ribbon."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/ticketstub",
                "text": "Lost items from the evening service are kept in the blue kiosk until noon."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "That would explain why I couldn't find it near the north entrance.",
                "answer": "a",
                "explanation": "The boat departed from the south pier."
            },
            {
                "id": "r2",
                "text": "Mine has the ribbon, but the handle is straight; probably not this one.",
                "answer": "b",
                "explanation": "The distinctive umbrella details are the wooden hook and yellow ribbon."
            },
            {
                "id": "r3",
                "text": "I'll check the kiosk before lunch tomorrow, then.",
                "answer": "c",
                "explanation": "The kiosk keeps evening-service lost property until noon."
            }
        ]
    },
    {
        "slug": "repair-cafe",
        "title": "The Repair Café Printer",
        "category": "Maker spaces",
        "prompt": "A community repair café is troubleshooting a 3D printer. Reattach each reply to the comment it actually answers.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/layerbylayer",
                "text": "The first layer is lifting at the back-left corner, even with a clean bed."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/nozzleknows",
                "text": "The clicking starts only after the nozzle reaches 210°C."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/spoolkeeper",
                "text": "This filament has been sitting open beside the sink for six months."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "Try checking the rear-left tram point before changing the whole bed level.",
                "answer": "a",
                "explanation": "It addresses the specific rear-left first-layer failure."
            },
            {
                "id": "r2",
                "text": "That temperature may be where the extruder gear begins slipping.",
                "answer": "b",
                "explanation": "It responds to the temperature-linked clicking."
            },
            {
                "id": "r3",
                "text": "A dry box might help; moisture can make it pop and feed unevenly.",
                "answer": "c",
                "explanation": "It responds to filament left exposed in a damp location."
            }
        ]
    },
    {
        "slug": "night-market",
        "title": "The Night Market Queue",
        "category": "Food communities",
        "prompt": "A stall owner is trying to untangle three complaints from last night's market. Match each reply to its parent comment.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/chililevel",
                "text": "The red chutney is made separately; the green one is the only sauce with peanuts."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/queuewatch",
                "text": "The card machine went offline for twelve minutes just after nine."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/crispyedge",
                "text": "The last batch of fritters came out softer because the oil temperature dropped."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "Good to know. I'll avoid the green dip because of the nut allergy.",
                "answer": "a",
                "explanation": "It responds to the sauce ingredient distinction."
            },
            {
                "id": "r2",
                "text": "That explains why the line stopped moving even though the cooks were ready.",
                "answer": "b",
                "explanation": "The card terminal outage halted payment."
            },
            {
                "id": "r3",
                "text": "A thermometer between batches should catch that before the next tray.",
                "answer": "c",
                "explanation": "It addresses the oil temperature drop and soft fritters."
            }
        ]
    },
    {
        "slug": "rooftop-skywatch",
        "title": "The Rooftop Skywatch",
        "category": "Science & space",
        "prompt": "An astronomy club's observation notes have become tangled. Match each follow-up to the observation it refers to.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/orbitnoted",
                "text": "The bright point near the Moon stayed fixed relative to the stars for twenty minutes."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/cloudwindow",
                "text": "A thin cloud band crossed the western horizon just before 10 PM."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/tripodlevel",
                "text": "The telescope image drifted north even after the mount was aligned."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "Then it was unlikely to be a plane; those lights would move against the background.",
                "answer": "a",
                "explanation": "It responds to the point remaining fixed relative to the stars."
            },
            {
                "id": "r2",
                "text": "That could explain the sudden loss of contrast on the western view.",
                "answer": "b",
                "explanation": "It refers to the cloud band crossing the western horizon."
            },
            {
                "id": "r3",
                "text": "Check the polar alignment again; a small error can cause that slow drift.",
                "answer": "c",
                "explanation": "It addresses the telescope's northward image drift."
            }
        ]
    },
    {
        "slug": "bus-detour",
        "title": "The Bus Route Detour",
        "category": "City life",
        "prompt": "A neighbourhood is comparing notes after a bus route changed unexpectedly. Put each reply back under the comment it answers.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/stopwatcher",
                "text": "The temporary stop is outside the post office while the bridge is repaired."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/route55",
                "text": "The first bus on the revised route is still scheduled for 6:20 AM."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/wheelchairroute",
                "text": "The replacement stop has a kerb, but no level boarding pad."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "Thanks — I'll wait on the post-office side rather than by the bridge.",
                "answer": "a",
                "explanation": "It refers to the temporary stop location."
            },
            {
                "id": "r2",
                "text": "So commuters on the early shift shouldn't need to leave earlier.",
                "answer": "b",
                "explanation": "It responds to the unchanged 6:20 AM first departure."
            },
            {
                "id": "r3",
                "text": "That makes the stop difficult for a chair user even if the kerb is there.",
                "answer": "c",
                "explanation": "It identifies the accessibility issue at the replacement stop."
            }
        ]
    },
    {
        "slug": "theatre-props",
        "title": "The Theatre Prop Table",
        "category": "Creative communities",
        "prompt": "A small theatre group has mixed up three backstage conversations. Rebuild the reply tree before tonight's performance.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/paintcall",
                "text": "The blue suitcase is the one that needs a fake broken latch for Act Two."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/quickchange",
                "text": "The green coat is hung on the left rack for the fast change."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/soundcue",
                "text": "The bell sound is triggered from the prompt desk, not the stage wing."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "I'll add the magnet there so the lid looks damaged but stays safe.",
                "answer": "a",
                "explanation": "It responds to the suitcase latch effect."
            },
            {
                "id": "r2",
                "text": "That gives the actor a clear mark for the costume swap.",
                "answer": "b",
                "explanation": "It refers to the coat's rack position for the quick change."
            },
            {
                "id": "r3",
                "text": "Then the stage manager needs to call it from the desk at the cue.",
                "answer": "c",
                "explanation": "It follows up on the prompt-desk bell trigger."
            }
        ]
    },
    {
        "slug": "dog-park",
        "title": "The Dog Park Tennis Ball",
        "category": "Pets & community",
        "prompt": "A tennis ball disappeared during a busy dog-park meet-up. Match each reply to the right witness comment.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/blueleash",
                "text": "The ball rolled under the wooden bench beside the water tap."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/spanielspotter",
                "text": "Milo carried a yellow ball with a paw-print stamp toward the small-dog gate at 4:15."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/parkvolunteer",
                "text": "The groundskeeper swept the north path before the gates closed."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "I'll look under that bench before we blame the dogs for taking it.",
                "answer": "a",
                "explanation": "It responds to the exact hiding place beside the tap."
            },
            {
                "id": "r2",
                "text": "That sounds like the one with the paw-print stamp we saw near the gate.",
                "answer": "b",
                "explanation": "It references Milo carrying the ball to the small-dog gate."
            },
            {
                "id": "r3",
                "text": "So anything left on that path may have been moved into the lost-property shed.",
                "answer": "c",
                "explanation": "It responds to the north-path cleanup."
            }
        ]
    },
    {
        "slug": "archive-box",
        "title": "The Archive Box Labels",
        "category": "History communities",
        "prompt": "A local-history group is sorting an unlabeled archive box. Reattach each reply to the clue it responds to.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/date-stamp",
                "text": "The envelope's postmark reads 14 March 1978, even though the letter is dated the 12th."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/foldline",
                "text": "The map has a crease through the old railway siding, not the river."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/inkandpaper",
                "text": "The blue ink bleeds through the paper, but the black annotations sit on top."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "That two-day gap is normal if it was posted after the collection run.",
                "answer": "a",
                "explanation": "It explains the letter date versus postmark date."
            },
            {
                "id": "r2",
                "text": "Then the crease probably marks the route that was removed from later editions.",
                "answer": "b",
                "explanation": "It interprets the railway siding marked by the crease."
            },
            {
                "id": "r3",
                "text": "The black notes were likely added later than the original blue writing.",
                "answer": "c",
                "explanation": "It uses the layering of the inks to infer chronology."
            }
        ]
    },
    {
        "slug": "co-op-fridge",
        "title": "The Co-op Fridge Labels",
        "category": "Food & sustainability",
        "prompt": "A community fridge has three confusing notes. Put each reply under the note it makes sense with.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/expirycheck",
                "text": "The soup containers are dated Tuesday, but the kitchen log says they were cooked Monday night."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/plantbased",
                "text": "The oat milk shelf is separate because the shared jug is used for dairy."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/fridgefriend",
                "text": "The top drawer runs two degrees warmer than the middle shelf."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "That makes the date label the packing day, not the cooking day.",
                "answer": "a",
                "explanation": "It reconciles the Tuesday label with Monday-night cooking."
            },
            {
                "id": "r2",
                "text": "Thanks — I'll use the carton on the left to avoid cross-contact.",
                "answer": "b",
                "explanation": "It responds to the separate oat-milk shelf and dairy jug."
            },
            {
                "id": "r3",
                "text": "I'll keep the ready-to-eat items in the middle rather than the drawer.",
                "answer": "c",
                "explanation": "It responds to the warmer top drawer."
            }
        ]
    },
    {
        "slug": "bike-workshop",
        "title": "The Bike Workshop Rattle",
        "category": "DIY & repair",
        "prompt": "A repair stand has three possible causes for a bike rattle. Match each reply to its diagnostic comment.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/chainline",
                "text": "The noise happens only in the two smallest rear cogs under load."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/rotortrue",
                "text": "The front rotor has a bright rub mark once per wheel rotation."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/cablehousing",
                "text": "The rear brake cable housing shifts when the bars turn fully left."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "That points toward chain alignment or indexing rather than a constant bearing issue.",
                "answer": "a",
                "explanation": "It addresses a noise limited to specific rear cogs under load."
            },
            {
                "id": "r2",
                "text": "A slight rotor warp could be touching the pad at that spot.",
                "answer": "b",
                "explanation": "It interprets the once-per-rotation rotor rub mark."
            },
            {
                "id": "r3",
                "text": "Check the housing stop; steering shouldn't pull the brake line like that.",
                "answer": "c",
                "explanation": "It responds to the cable housing moving with the handlebars."
            }
        ]
    },
    {
        "slug": "community-radio",
        "title": "The Community Radio Static",
        "category": "Audio & maker culture",
        "prompt": "A volunteer station has three audio problems to solve. Reconnect the replies to the right studio note.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/levelcheck",
                "text": "The guest microphone peaks red only when the speaker leans toward the desk."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/groundloop",
                "text": "A low hum appears when the laptop is connected to the projector and mixer together."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/streambuffer",
                "text": "The online stream is ten seconds behind the studio monitor."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "Move the mic a little off-axis and set a lower input gain for that guest.",
                "answer": "a",
                "explanation": "It targets the proximity-linked clipping on the guest microphone."
            },
            {
                "id": "r2",
                "text": "Try isolating the laptop power path; those two grounded devices may form a loop.",
                "answer": "b",
                "explanation": "It responds to the hum appearing with both connected devices."
            },
            {
                "id": "r3",
                "text": "That delay is probably the encoder buffer, not the room's audio chain.",
                "answer": "c",
                "explanation": "It addresses the stream's ten-second delay versus the studio monitor."
            }
        ]
    },
    {
        "slug": "boardgame-cafe",
        "title": "The Board-Game Café Token",
        "category": "Games & tabletop",
        "prompt": "A café is trying to identify where a missing tournament token went. Rebuild the thread from the replies.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/meeplekeeper",
                "text": "The silver first-player token was last on table four during round two."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/sleevedcards",
                "text": "The card sleeves were collected into the green box after the final match."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/scorekeeper",
                "text": "The bracket sheet was updated at 8:45, after the last pairing changed."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "I'll check the table-four tray before we open the spare component kit.",
                "answer": "a",
                "explanation": "It points back to the token's last known table."
            },
            {
                "id": "r2",
                "text": "Then it may be in the same box as the extra deck protectors.",
                "answer": "b",
                "explanation": "It follows the sleeves being collected in the green box."
            },
            {
                "id": "r3",
                "text": "That later timestamp is the version we should use for standings.",
                "answer": "c",
                "explanation": "It responds to the updated bracket sheet after the pairing change."
            }
        ]
    },
    {
        "slug": "garden-water",
        "title": "The Shared Garden Watering",
        "category": "Gardening communities",
        "prompt": "Three neighbours are comparing watering notes after a dry weekend. Match each reply to the plant-care comment it answers.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/raisedbed",
                "text": "The raised bed dries out first because the wooden sides catch the afternoon sun."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/dripline",
                "text": "The drip line is blocked at the final emitter, not at the tap."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/shadecloth",
                "text": "The seedlings wilted only after the shade cloth was removed at noon."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "A thicker mulch layer around those boards should slow the loss of moisture.",
                "answer": "a",
                "explanation": "It addresses the raised bed drying in afternoon sun."
            },
            {
                "id": "r2",
                "text": "So clearing the last nozzle should restore flow without changing the pressure.",
                "answer": "b",
                "explanation": "It refers to the blocked final emitter."
            },
            {
                "id": "r3",
                "text": "Put the cover back during the hottest hours and see if they recover.",
                "answer": "c",
                "explanation": "It directly addresses wilting after shade removal at noon."
            }
        ]
    },
    {
        "slug": "museum-audio",
        "title": "The Museum Audio Guide",
        "category": "Culture & museums",
        "prompt": "A museum volunteer has three reports from visitors. Reconnect each response to its original report.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/galleryguide",
                "text": "The audio guide skips track seven in the sculpture room but plays it in the lobby."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/ticketdesk",
                "text": "The family tickets were printed with the old closing time of 6 PM."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/accessroute",
                "text": "The lift is working, but the east corridor is closed for floor repairs."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "That sounds like a room beacon issue rather than a damaged audio file.",
                "answer": "a",
                "explanation": "It distinguishes the room-specific skip from a track problem."
            },
            {
                "id": "r2",
                "text": "We'll reprint those with the 5:30 PM time before the next group arrives.",
                "answer": "b",
                "explanation": "It responds to the outdated closing time on tickets."
            },
            {
                "id": "r3",
                "text": "Visitors should use the west entrance to reach the lift without the closed hall.",
                "answer": "c",
                "explanation": "It provides an alternative route around the east corridor closure."
            }
        ]
    },
    {
        "slug": "community-orchestra",
        "title": "The Orchestra Rehearsal",
        "category": "Music communities",
        "prompt": "Three rehearsal notes were posted out of order. Rebuild the comment thread before the players return to their seats.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/secondclarinet",
                "text": "The stand light goes dim only when the music stand is tucked behind the cello row."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/bar43",
                "text": "The conductor shortened the pickup into bar 43 after the brass entrance."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/mutecase",
                "text": "The spare mute tray was moved from stage left to the green-room shelf."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "I could read the top line, but the lower system disappeared just before my entrance.",
                "answer": "a",
                "explanation": "The stand's position puts the light behind the cello row, shading the lower page."
            },
            {
                "id": "r2",
                "text": "The pickup was cut to two beats, so the old four-beat count-in no longer fits.",
                "answer": "b",
                "explanation": "The printed count no longer matches the conductor's shortened pickup."
            },
            {
                "id": "r3",
                "text": "Found them beside the costume rack; the tray was never taken out of the building.",
                "answer": "c",
                "explanation": "The tray was relocated to the green room rather than lost."
            }
        ]
    },
    {
        "slug": "shared-tool-shed",
        "title": "The Shared Tool Shed",
        "category": "DIY communities",
        "prompt": "A neighbourhood tool library has three unresolved notes. Each reply belongs to a different part of the checkout system.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/clutchclick",
                "text": "The blue drill battery is full, but its clutch clicks before the bit reaches the timber."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/bubblelevel",
                "text": "Two spirit levels came back together; one has a cracked end cap and a loose vial."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/keycode",
                "text": "The key safe now uses the last four digits of the booking code, not the shed postcode."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "That explains why the motor keeps turning while the fastener stays exactly where it was.",
                "answer": "a",
                "explanation": "A slipping clutch can make the drill sound active without driving the fastener."
            },
            {
                "id": "r2",
                "text": "I'll mark the one with the wandering bubble out of service before the next booking.",
                "answer": "b",
                "explanation": "The damaged vial makes one of the returned levels unreliable."
            },
            {
                "id": "r3",
                "text": "No wonder the old note failed; I was entering the location digits instead.",
                "answer": "c",
                "explanation": "The entry code changed from the postcode to the booking reference."
            }
        ]
    },
    {
        "slug": "community-cinema",
        "title": "The Community Cinema Screen",
        "category": "Film communities",
        "prompt": "A volunteer cinema has mixed up three technical reports. Reattach the follow-ups to the problem each one actually addresses.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/subtitlecheck",
                "text": "Captions appear three frames early in reel two, while the other reels stay in sync."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/fannoise",
                "text": "A short audio pop begins whenever the projector fan switches to its higher setting."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/seatmap",
                "text": "The booking page has seats 14 and 15 reversed, although the printed room plan is correct."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "Then the master file is probably fine; the offset is isolated to that one section.",
                "answer": "a",
                "explanation": "Only reel two is affected, pointing to its subtitle timing rather than the full film."
            },
            {
                "id": "r2",
                "text": "Try the isolated outlet first. The noise follows the motor, not the soundtrack.",
                "answer": "b",
                "explanation": "The pop appears with the fan speed change, suggesting electrical interference."
            },
            {
                "id": "r3",
                "text": "I'll move those two reservations before the doors open so nobody loses a place.",
                "answer": "c",
                "explanation": "The issue is the swapped seat numbers in the online booking map."
            }
        ]
    },
    {
        "slug": "rooftop-garden",
        "title": "The Rooftop Garden Rotation",
        "category": "Gardening communities",
        "prompt": "Three gardeners compared notes after a hot weekend. Rebuild which follow-up belongs to each observation.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/farbed",
                "text": "Water pressure falls only at the far raised bed; the tap and first two beds are normal."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/compostlid",
                "text": "The compost bin is damp at the lid but unusually dry at the bottom, with ants around the hinge."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/shadecloth",
                "text": "Seedlings were upright until the shade cloth came off at noon on Sunday."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "The final connector may have folded around the corner; changing the tap won't reach it.",
                "answer": "a",
                "explanation": "The pressure loss begins only at the far bed, so the last section of hose is the likely fault."
            },
            {
                "id": "r2",
                "text": "If the lower layers are still dry, turn the pile and check underneath the lid before adding water.",
                "answer": "b",
                "explanation": "The moisture pattern and ants suggest a localised problem around the lid, not a uniformly wet pile."
            },
            {
                "id": "r3",
                "text": "They were fine in the morning. Restore the midday cover before changing the watering schedule.",
                "answer": "c",
                "explanation": "The wilting began after shade was removed at the hottest point of the day."
            }
        ]
    },
    {
        "slug": "sewing-machine",
        "title": "The Repair Café Sewing Machine",
        "category": "Repair communities",
        "prompt": "A repair café is diagnosing a machine that behaves differently under three conditions. Match the replies to the right note.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/reversefeed",
                "text": "Thread tension looks even forward, but bunches underneath after a reverse stitch."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/footpedal",
                "text": "The work lamp flickers only while the foot pedal is pressed past halfway."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/bobbincase",
                "text": "The spare bobbin case is marked left-wind, while the machine's manual specifies right-wind."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "The timing may be fine at normal feed; check what changes when the fabric reverses.",
                "answer": "a",
                "explanation": "The thread bunching appears specifically during reverse feed, not ordinary stitching."
            },
            {
                "id": "r2",
                "text": "That sounds like a shared contact or worn switch rather than a bulb that has failed outright.",
                "answer": "b",
                "explanation": "The lamp flickers in response to pedal position, indicating an electrical connection issue."
            },
            {
                "id": "r3",
                "text": "The part fits the slot, but that winding direction will keep the tension path wrong.",
                "answer": "c",
                "explanation": "The case is physically compatible but uses the wrong winding direction."
            }
        ]
    },
    {
        "slug": "archive-audio-tour",
        "title": "The Archive Audio Walk",
        "category": "Local history",
        "prompt": "A volunteer history walk has three visitor reports. Reconnect the answers to the original comment they address.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/qrmarker",
                "text": "The courthouse QR marker opens last year's route map, although the other markers show the new edition."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/recordingdesk",
                "text": "The narration reaches the railway platform eight seconds before the group arrives there."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/gateclosed",
                "text": "The final stop is behind a locked service gate during weekend opening hours."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "That one needs a replacement sticker, not a new phone or a fresh scan app.",
                "answer": "a",
                "explanation": "The outdated route is linked to one marker, so that marker's destination needs updating."
            },
            {
                "id": "r2",
                "text": "Move the playback cue later; the recording itself can stay exactly as it is.",
                "answer": "b",
                "explanation": "The audio is ahead of the walkers, so the start cue is too early."
            },
            {
                "id": "r3",
                "text": "The accessible loop should finish at the public courtyard instead of sending people through there.",
                "answer": "c",
                "explanation": "The last stop is inaccessible during public hours because it sits beyond a locked gate."
            }
        ]
    },
    {
        "slug": "community-freezer",
        "title": "The Community Kitchen Freezer",
        "category": "Food communities",
        "prompt": "Three kitchen volunteers left notes after a stock check. Rebuild the thread before the next meal service.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/datefirst",
                "text": "The meal tubs show the day they were portioned, not the evening they went into the freezer."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/coldspot",
                "text": "The display reads minus eighteen at the door, but the probe at the rear shelf reads minus seven."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/ladleline",
                "text": "The same ladle was used for the peanut sauce and then returned to the plain soup pot."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "We need the cooling and storage times too; the printed day alone cannot establish the safe window.",
                "answer": "a",
                "explanation": "The label records portioning, not when the food was frozen."
            },
            {
                "id": "r2",
                "text": "Do not load another tray until the warm section has been checked; the front reading is misleading.",
                "answer": "b",
                "explanation": "The rear shelf is substantially warmer than the door display suggests."
            },
            {
                "id": "r3",
                "text": "Replace the pot and utensils before serving anyone who needs to avoid that ingredient.",
                "answer": "c",
                "explanation": "The shared ladle creates a cross-contact risk for the peanut sauce."
            }
        ]
    },
    {
        "slug": "bird-count",
        "title": "The Dawn Bird Count",
        "category": "Nature communities",
        "prompt": "A weekend survey has three data-quality problems. Match each follow-up to the observation it resolves.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/timezonebird",
                "text": "Every dawn chorus entry from the eastern team is exactly thirty minutes later than the field clock."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/doubleheron",
                "text": "A heron appears in both the canal path sheet and the meadow sheet at the same minute."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/nestprivacy",
                "text": "A public spreadsheet includes exact coordinates for an active nest beside the footpath."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "The device may have kept its old offset after the clocks were changed; correct the batch, not each note.",
                "answer": "a",
                "explanation": "A fixed thirty-minute shift points to a clock configuration error affecting the whole team."
            },
            {
                "id": "r2",
                "text": "Compare the plumage detail and observer initials before adding another individual to the total.",
                "answer": "b",
                "explanation": "The same bird may have been counted on two overlapping routes."
            },
            {
                "id": "r3",
                "text": "Generalise that location to the nearest habitat zone before the file is shared again.",
                "answer": "c",
                "explanation": "Precise active-nest coordinates should not be exposed in a public dataset."
            }
        ]
    },
    {
        "slug": "ferry-festival",
        "title": "The Harbour Festival Return",
        "category": "Local travel",
        "prompt": "Three visitors had different problems after the harbour festival. Reattach each reply to the note it actually follows.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/lowtidedock",
                "text": "The return boat uses the east landing at low tide, even though the outbound service leaves from the main pier."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/screenbrightness",
                "text": "The ticket kiosk fails to scan QR codes when a phone screen is dimmed below minimum brightness."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/lostproperty",
                "text": "The festival lost-property desk keeps unclaimed items for forty-eight hours, not a full week."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "I waited beside the outbound queue and watched the last one depart from the other side.",
                "answer": "a",
                "explanation": "The return service changes landing at low tide."
            },
            {
                "id": "r2",
                "text": "Turning the display up solved it immediately; the code itself was valid all along.",
                "answer": "b",
                "explanation": "The scanner problem depends on screen brightness, not on the ticket code."
            },
            {
                "id": "r3",
                "text": "I'll go back this afternoon rather than assume the desk still has it next weekend.",
                "answer": "c",
                "explanation": "The holding period is only forty-eight hours."
            }
        ]
    },
    {
        "slug": "book-exchange",
        "title": "The Book Exchange Shelves",
        "category": "Book communities",
        "prompt": "A volunteer book exchange changed its catalogue and opening routine. Rebuild the thread from three shuffled replies.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/shelforder",
                "text": "The new shelves are sorted by author surname, but the online catalogue still sorts by title."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/tactilelabels",
                "text": "The large-print shelf has labels, but the braille markers were not returned after repainting."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/holidayhours",
                "text": "The return box will be emptied Tuesday because Monday is a public holiday."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "That is why searching the first word sends people to the wrong bay; the catalogue needs the same key.",
                "answer": "a",
                "explanation": "The physical shelves and digital listing use different sort orders."
            },
            {
                "id": "r2",
                "text": "The text is visible from standing height, but a reader using touch cannot identify the section.",
                "answer": "b",
                "explanation": "The missing tactile markers make the shelf difficult to navigate for blind visitors."
            },
            {
                "id": "r3",
                "text": "I'll leave my donation in the slot and wait until the next collection day for the receipt.",
                "answer": "c",
                "explanation": "The collection is delayed by the Monday holiday."
            }
        ]
    },
    {
        "slug": "mountain-rescue-map",
        "title": "The Mountain Rescue Map",
        "category": "Outdoor communities",
        "prompt": "A walking group noticed three inconsistencies on a trail map. Reconnect the replies to the relevant report.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/contourlines",
                "text": "The contour labels are correct, but the printed scale bar was copied from the older map edition."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/bridgewashout",
                "text": "The footbridge is marked open even though the crossing was washed out during last week's storm."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/shelterbeacon",
                "text": "The emergency shelter beacon works, but the battery indicator has been stuck at full since winter."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "Distances measured with a ruler will be wrong even if the elevation marks look convincing.",
                "answer": "a",
                "explanation": "An outdated scale bar makes map-distance estimates unreliable."
            },
            {
                "id": "r2",
                "text": "That crossing needs to be removed from the safe route until someone checks it in person.",
                "answer": "b",
                "explanation": "The bridge is physically damaged despite what the map currently shows."
            },
            {
                "id": "r3",
                "text": "Test it under load before trusting the green symbol during an emergency.",
                "answer": "c",
                "explanation": "A frozen battery indicator cannot be treated as evidence of remaining charge."
            }
        ]
    },
    {
        "slug": "local-newspaper",
        "title": "The Local Paper Deadline",
        "category": "Writing communities",
        "prompt": "Three corrections arrived after the community paper went to proof. Put each follow-up beneath the note it addresses.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/classifiedsdesk",
                "text": "The classified page still carries last month's closing date for the repair shop."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/captionwriter",
                "text": "The photograph is from Saturday's march, but the caption names Friday's meeting."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/previewlink",
                "text": "The QR code in the print edition opens the editor's preview rather than the public article."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "I'll confirm the business hours directly; this one cannot be fixed by changing the layout alone.",
                "answer": "a",
                "explanation": "The closing date is a factual detail in the classified listing."
            },
            {
                "id": "r2",
                "text": "Then the caption was copied forward; the photograph itself belongs to the Saturday march.",
                "answer": "b",
                "explanation": "The event date in the caption conflicts with the image's provenance."
            },
            {
                "id": "r3",
                "text": "The destination needs the live publication address before the plates are sent out.",
                "answer": "c",
                "explanation": "The QR code points to an internal preview rather than the public article."
            }
        ]
    },
    {
        "slug": "makerspace-laser",
        "title": "The Makerspace Laser Cutter",
        "category": "Maker communities",
        "prompt": "A makerspace has three separate machine-safety notes. Match each reply to its original observation.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/focusgauge",
                "text": "The cut is clean near the front edge but chars at the back, where the focus gauge sits lower."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/exhaustcheck",
                "text": "The extraction fan runs, but the airflow flap stays almost closed when the lid is down."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/materiallist",
                "text": "Acrylic offcuts were placed on the plywood rack because both bins use the same label colour."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "Re-level the bed before raising power; the unevenness follows the work surface, not the design.",
                "answer": "a",
                "explanation": "The focus height differs across the bed, causing the rear edge to char."
            },
            {
                "id": "r2",
                "text": "A motor sound is not proof of ventilation. Stop the next job until the path is clear.",
                "answer": "b",
                "explanation": "The fan is running without adequate extraction through the closed flap."
            },
            {
                "id": "r3",
                "text": "Separate the containers by material name as well as colour before anyone loads a job.",
                "answer": "c",
                "explanation": "The storage labels can cause incompatible material to be selected."
            }
        ]
    },
    {
        "slug": "festival-stage",
        "title": "The Festival Stage Changeover",
        "category": "Live events",
        "prompt": "A community festival crew is trying to fix three issues before the next act. Rebuild which reply belongs where.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/stageplot",
                "text": "The keyboard riser is drawn on the left of the stage plan, but the cable run exits on the right."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/wirelessmic",
                "text": "The spare microphone is charged, but its receiver is still paired to yesterday's channel."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/changeoverclock",
                "text": "The next act has a six-minute changeover, not the usual ten, because the weather window is closing."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "The tape marks will put the stand across the crossing unless the drawing is mirrored first.",
                "answer": "a",
                "explanation": "The stage plot and cable route use opposite sides."
            },
            {
                "id": "r2",
                "text": "Power is not the problem; scan a clean frequency before handing it to the singer.",
                "answer": "b",
                "explanation": "The microphone is charged but still configured to an old receiver channel."
            },
            {
                "id": "r3",
                "text": "Drop the extra backline swap and keep only the items the next group needs immediately.",
                "answer": "c",
                "explanation": "The reduced changeover time requires a shorter equipment transition."
            }
        ]
    },
    {
        "slug": "public-pool",
        "title": "The Public Pool Lane Board",
        "category": "Local community",
        "prompt": "A public pool's noticeboard has three confusing updates. Match the replies to the original comments they resolve.",
        "parents": [
            {
                "id": "a",
                "tag": "A",
                "handle": "u/laneallocation",
                "text": "The fast lane is reserved for club training until 7:15, although the board still says 7:00."
            },
            {
                "id": "b",
                "tag": "B",
                "handle": "u/lockerkey",
                "text": "The replacement locker keys open the lower row only; the upper row still uses the old set."
            },
            {
                "id": "c",
                "tag": "C",
                "handle": "u/chemicaltest",
                "text": "The water test is within range at the shallow end but has not been repeated beside the deep-end return."
            }
        ],
        "replies": [
            {
                "id": "r1",
                "text": "The timetable needs the extra quarter-hour so casual swimmers know when the space actually opens.",
                "answer": "a",
                "explanation": "The reservation extends fifteen minutes beyond the displayed time."
            },
            {
                "id": "r2",
                "text": "That is why the top compartments still reject the new tag; they were not re-keyed.",
                "answer": "b",
                "explanation": "Only the lower lockers have been changed to the replacement key system."
            },
            {
                "id": "r3",
                "text": "One reading cannot clear the whole basin if circulation differs at the far end.",
                "answer": "c",
                "explanation": "The deep end has not yet had a sample, so the test coverage is incomplete."
            }
        ]
    }
];
