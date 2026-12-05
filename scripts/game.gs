/////////////////////////////////////////////////////////////////////////////////
// game.gs
// Users write here basic functions specific for their game. Also check the gamedef.gs
// Advanced users may need to adjust other files as well.
//
// Here are the callback functions that usually stay in this file:
//
// Initialization callbacks:
// RoomsSetNames, ObjectsSetNames, RoomSetCustomText, SaveUserData, LoadUserData, BeginNewGame
//
// Rooms interaction callbacks:
// UpdateRoom_RX_RY()			- called by HandlerGameUpdate while player is in room RX,RY (non-latent)
// AfterRoom_RX_RY()			- called by HandlerGameAfterUpdate while player is in room RX,RY (non-latent)
// OpenRoom_RX_RY()				- called by HandlerRoomOpen when room RX,RY is opened (non-latent)
// CloseRoom_RX_RY()			- called by HandlerRoomClose when room RX,RY is closed (non-latent)
// OutRoom_RX_RY()				- called by HandlerRoomOut when player wants to exit room RX,RY (can reposition player here) (non-latent)
//
// Objects interaction callbacks:
// PickupObject_ID()			- called when picking up item ID (latent)
// DropObject_ID()				- called when droping item ID (latent)
// ActionObject_ID()			- called when player hits ACTION key on object ID (latent)
// UseObject_ID( idx )			- called when player wants to use object idx (from inventory) over the ID object (from the map) (latent)
// CollideObject_ID_MODE()		- called when player collides with object ID in mode MODE (0=exit from collision, 1=just entered collision, 2=continuing to collide) (latent)
//
// Player callbacks:
// PlayerDeathMessage( death ) 	- called by PlayerLoseLife and sould just return the death message text. return "" for no death message box (latent)
// RespawnPlayer_DEATH()		- called by PlayerLoseLife for custom death respawns. DEATH is the value of player's P_DEATH property
//
// ID, RX, RY, MODE are to pe replaced with coresponding numbers
//
/////////////////////////////////////////////////////////////////////////////////

/////////////////////////////////////////////////////////////////////////////////
// Sets room names (non-latent)
// By default it loads them from the dizzy.nam file, using the RoomsLoadNames() function.
// You can also set the names for each room, by hand, with RoomSetName().
// Ex: RoomSetName( 1,1, "PRESS ACTION TO START" );
/////////////////////////////////////////////////////////////////////////////////
func RoomsSetNames()
{
	RoomsLoadNames(ROOM_NAMESFILE);
}

/////////////////////////////////////////////////////////////////////////////////
// Sets names to object items (non-latent)
// All items tht you might pick up and view in the inventory, must have names set.
// Use the ID you specified for the object in the map editor, to find the object.
// See ObjSetName() and ObjFind().
// Ex: ObjSetName(ObjFind(100),"BUCKET");
/////////////////////////////////////////////////////////////////////////////////
func ObjectsSetNames()
{
	ObjSetName(ObjFind(100), OBJ_100);
	ObjSetName(ObjFind(101), OBJ_101);
	ObjSetName(ObjFind(102), OBJ_102);
	ObjSetName(ObjFind(103), OBJ_103);
	ObjSetName(ObjFind(104), OBJ_104);
	ObjSetName(ObjFind(105), OBJ_105);
	ObjSetName(ObjFind(106), OBJ_106);
	ObjSetName(ObjFind(107), OBJ_107);
	ObjSetName(ObjFind(108), OBJ_108);
	ObjSetName(ObjFind(109), OBJ_109);
	ObjSetName(ObjFind(110), OBJ_110);
	ObjSetName(ObjFind(111), OBJ_111);
	ObjSetName(ObjFind(112), OBJ_112);
	ObjSetName(ObjFind(113), OBJ_113);
	ObjSetName(ObjFind(114), OBJ_114);
	ObjSetName(ObjFind(115), OBJ_115);
	ObjSetName(ObjFind(116), OBJ_116);
	ObjSetName(ObjFind(117), OBJ_117);
	ObjSetName(ObjFind(118), OBJ_118);
	ObjSetName(ObjFind(119), OBJ_119);
	ObjSetName(ObjFind(120), OBJ_120);
	ObjSetName(ObjFind(121), OBJ_121);
	ObjSetName(ObjFind(122), OBJ_122);
	ObjSetName(ObjFind(123), OBJ_123);
	ObjSetName(ObjFind(124), OBJ_124);
	ObjSetName(ObjFind(125), OBJ_125);
	ObjSetName(ObjFind(126), OBJ_126);
	ObjSetName(ObjFind(127), OBJ_127);
	ObjSetName(ObjFind(128), OBJ_128);
	ObjSetName(ObjFind(129), OBJ_129);
	ObjSetName(ObjFind(130), OBJ_130);
	ObjSetName(ObjFind(131), OBJ_131);
	ObjSetName(ObjFind(132), OBJ_132);
	ObjSetName(ObjFind(133), OBJ_133);
	ObjSetName(ObjFind(134), OBJ_134);
	ObjSetName(ObjFind(135), OBJ_135);
	ObjSetName(ObjFind(136), OBJ_136);
	ObjSetName(ObjFind(137), OBJ_137);
}

/////////////////////////////////////////////////////////////////////////////////
// IN: int; rx; room x coordinate
// IN: int; ry; room y coordinate
// IN: int; idx; room custom text index (0-3)
// IN: ref; strref; string reference to the custom text
// Sets custom texts for each room (non-latent)
// There are 4 custom texts per room, that can be set from the map editor.
// They are saved by default in the ROOM_TEXTSFILE file (dizzy.rt)
// Each game receives these texts through this callback when the map is loaded
// and it can interpret them as it wants, for example to fill custom structures
// per each room, like ambient sounds, or any other things.
// Only non-empty strings are saved from the editor.
// This function uses string reference for speed.
/////////////////////////////////////////////////////////////////////////////////
func RoomSetCustomText( rx, ry, idx, refstr )
{
	// println("RCT: ",rx,",",ry,",",idx," = ",(*refstr));
	// ...
}

/////////////////////////////////////////////////////////////////////////////////
// IN: int; death; cause of death
// Returns the player death message. Called by PlayerLoseLife().
// Declare more death defines in gamedef.gs (like DEATH_INFIRE, or DEATH_BATS)
// and set them to hurt and kill objects or just set them in the player's 
// P_DEATH property, then return specific messages in this callback, 
// for each cacuse of death .
/////////////////////////////////////////////////////////////////////////////////
func PlayerDeathMessage( death )
{
	if(death==DANGER_BAT)			return TXT_DEATH_BAT;
	if(death==DANGER_SPIDER)		return TXT_DEATH_SPIDER;
	if(death==DANGER_BIRD)			return TXT_DEATH_BIRD;
	if(death==DANGER_POPPY)			return TXT_DEATH_POPPY;
	if(death==DANGER_FIRE)			return TXT_DEATH_FIRE;
	if(death==DANGER_WATER)			return TXT_DEATH_WATER;
	if(death==DANGER_FALL)			return TXT_DEATH_FALL;
	if(death==DANGER_SNAKE)			return TXT_DEATH_SNAKE;
	if(death==DANGER_DRAGON)		return TXT_DEATH_DRAGON;
	if(death==DANGER_RAIN)			return TXT_DEATH_RAIN;
	if(death==DANGER_RAT)			return TXT_DEATH_RAT;
	if(death==DANGER_GATE)			return TXT_DEATH_GATE;
	if(death==-1)					return "";
	// ...
	return "YOU HAVE DIED!";		// default
}

/////////////////////////////////////////////////////////////////////////////////
// IN: int; file; file handler
// OUT: int; return 0 if something has failed, or 1 if operation was successful
// Saves additional user data.
// Users can save here the additional data (like global GS9 variables) they might need to place in the saved game file.
// Called from SaveGame(). See LoadUserData().
// Ex: if(!gs_filewriteint(g_myvariable,file)) return 0;
/////////////////////////////////////////////////////////////////////////////////
func SaveUserData( file )
{
	// ...
	return 1;
}

/////////////////////////////////////////////////////////////////////////////////
// IN: int; file; file handler
// OUT: int; return 0 if something has failed, or 1 if operation was successful
// Load additional user data.
// Users can load here the additional data (like global GS9 variables) they saved before.
// They can also set various things, that depends on the just loaded data.
// For example, since the room's or object's names are not stored in the saved game, 
// if such a name is changed as the result of a solved puzzle, when the game is loaded, 
// it must be changed again, accordingly to the status of the puzzle.
// Called from LoadGame(). See SaveUserData(). 
// Ex: if(!gs_filereadint(&g_myvariable, file)) return 0;
/////////////////////////////////////////////////////////////////////////////////
func LoadUserData( file )
{
	// ...
	return 1;
}

/////////////////////////////////////////////////////////////////////////////////
// This function is called from MainMenu when a new game begins.
// Users must write here whatever they need their game to do, when it's started.
// For example here can be placed or called an intro sequence.
// In the end, the game must be unpaused, the player must be positioned where he must start, game music can be played, etc.
// In the Default Template this also opens a "Hello World!" message.
// Latent function.
/////////////////////////////////////////////////////////////////////////////////
func BeginNewGame()
{
	PlayerSetPos(PLAYER_BEGINX,PLAYER_BEGINY);	// set begin position
	PlayerSet(P_LIFE,1);
	PlayerSet(P_LIFEDEC, 0);
	PlayerSet(P_LIFEDECSTEP, 1);
	PlayerSet(P_LIFEINC, MAXLIFE-1);
	PlayerSet(P_SCORE, 0);

	GameSet(G_PAUSE,0);							// unpause the game
	PlayerSet(P_DISABLE,0);						// enable player
	MusicFade(0,1);								// set music fade options
	MusicPlay(MUSIC_DEFAULT);					// play default music
}

/////////////////////////////////////////////////////////////////////////////////
// Add to games score
/////////////////////////////////////////////////////////////////////////////////
func AddScore( add )
{
	score = PlayerGet(P_SCORE);
	score += add;
	PlayerSet(P_SCORE,score);
}

/////////////////////////////////////////////////////////////////////////////////
// Interactions
/////////////////////////////////////////////////////////////////////////////////

// Inside Dizzy's hut - the door
func ActionObject_201()
{
	handleIdx = ObjFind(103);
	doorIdx = ObjFind(201);
	if (InventoryFind(handleIdx)!=-1)
	{
		ObjSet(doorIdx, O_MATERIAL, MAT_DOOR);
		EnterDoor( doorIdx );
		InventorySub(handleIdx);
		for(i=900;i<=954;i++)
		{
			itemIdx = BrushFind(i);
			BrushSet(itemIdx,B_TILE,309);
		}
		pogieIdx = ObjFind(203);
		ObjSet(pogieIdx,O_DISABLE,1);
		GameCommand(CMD_REFRESH);
	}
	else
	{
		Message1(TXT_DIZZY_DOOR);
	}
}

// Inside Dizzy's hut - Pogie
func ActionObject_203()
{
	pogieIdx = ObjFind(203);
	pogieStatus = ObjGet(pogieIdx,O_STATUS);
	if (pogieStatus==0)
	{
		Message1(DLG_POGIE_1_D);
		Message2(DLG_POGIE_2);
		ObjSet(pogieIdx,O_STATUS,1);
	}
	else
	{
		Message2(DLG_POGIE_2);
	}
}

// Outside Dizzy's hut - Mayor first dialog
func CollideObject_252_1()
{
	doorAreaIdx = ObjFind(252);
	doorStatus = ObjGet(doorAreaIdx,O_STATUS);
	if (doorStatus==0)
	{
		WaitFrames(8);
		Message2(DLG_MAYOR_1);
		Message1(DLG_MAYOR_2_D);
		Message2(DLG_MAYOR_3);
		Message1(DLG_MAYOR_4_D);
		Message2(DLG_MAYOR_5);
		Message1(DLG_MAYOR_6_D);
		ObjSet(doorAreaIdx,O_STATUS,1);
	}
}

// Outside Dizzy's hut - Daisy dialog
func CollideObject_252_0()
{
	if (GameGet(G_ROOMX) != 12 || GameGet(G_ROOMY) != 4)
	{
		return;
	}

	doorAreaIdx = ObjFind(252);
	doorStatus = ObjGet(doorAreaIdx,O_STATUS);
	if (doorStatus==1)
	{
		daisyIdx = ObjFind(205);
		smokeIdx = ObjFind(206);

		ObjSet(smokeIdx, O_DISABLE, 0);
		ObjPlayAnimFrames( smokeIdx, {0,1,2,3,2,1,0} );
		ObjSet(smokeIdx, O_DISABLE, 1);

		ObjSet(daisyIdx, O_DISABLE, 0);
		ObjPlayAnimFrames( daisyIdx, {0,1,2,3,2,1} );
		Message2(DLG_DAISY_1);

		ObjSet(smokeIdx, O_DISABLE, 0);
		ObjPlayAnimFrames( smokeIdx, {0,1,2,3,2,1,0} );
		ObjSet(smokeIdx, O_DISABLE, 1);
		ObjSet(daisyIdx, O_DISABLE, 1);
		
		ObjSet(doorAreaIdx,O_STATUS,2);
	}
}

// Boots
func ActionObject_100()
{
	bootsIdx = ObjFind(100);
	ObjSet(bootsIdx, O_DISABLE, 1);
	jokeIdx = BrushFind(240);
	BrushSet(jokeIdx, B_LAYER, 6);
	Message1(DLG_MAYOR_7_D);
	Message2(DLG_MAYOR_8);
	Message1(DLG_MAYOR_9_D);
	Message2(DLG_MAYOR_10);
	Message1(DLG_MAYOR_11_D);

	RoomSet(12,4,R_STATUS,1);
}

func UpdateRoom_12_4()
{
	pogieIdx = ObjFind(207);

	// Pogie moving
	if (ObjGet(pogieIdx, O_DISABLE) == 0)
	{
		AIUpdateTrain(pogieIdx);

		if (ObjGet(pogieIdx, O_TARGET) == 0)
		{
			mayorIdx = ObjFind(204);
			ObjSet(mayorIdx, O_STATUS, 1);
			ObjSet(pogieIdx, O_DISABLE, 1);
		}
	}

	status = RoomGet(12,4,R_STATUS);

	if (status == 1)
	{
		RoomSet(12,4,R_STATUS,2);
		fid = gs_fid( "BootsScene" );
		if(fid!=-1)	ScrRequest(fid);
	}

	if (status == 3)
	{
		RoomSet(12,4,R_STATUS,4);
		fid = gs_fid( "WitchAppearScene" );
		if(fid!=-1)	ScrRequest(fid);
	}

	if (status == 5)
	{
		RoomSet(12,4,R_STATUS,6);
		fid = gs_fid( "WitchDialogScene" );
		if(fid!=-1)	ScrRequest(fid);
	}
}

// Outside Dizzy's hut - Pogie
func ActionObject_207()
{
	Message1(DLG_POGIE_3_D);
	Message2(DLG_POGIE_4);
}

func BootsScene()
{
	WaitFrames(48);
	if (GameGet(G_ROOMX) != 12 || GameGet(G_ROOMY) != 4)
	{
		RoomSet(12,4,R_STATUS,1);
		return;
	}
	Message1(DLG_MAYOR_12_D);
	Message2(DLG_MAYOR_13);
	RoomSet(12,4,R_STATUS,3);
}

func WitchAppearScene()
{
	WaitFrames(48);
	if (GameGet(G_ROOMX) != 12 || GameGet(G_ROOMY) != 4)
	{
		RoomSet(12,4,R_STATUS,3);
		return;
	}

	witchIdx = ObjFind(210);
	smokeIdx = ObjFind(211);

	ObjSet(smokeIdx, O_DISABLE, 0);
	ObjPlayAnimFrames( smokeIdx, {0,1,2,3,2,1,0} );
	ObjSet(smokeIdx, O_DISABLE, 1);
	ObjSet(witchIdx, O_DISABLE, 0);

	RoomSet(12,4,R_STATUS,5);
}

func WitchDialogScene()
{
	WaitFrames(4);
	if (GameGet(G_ROOMX) != 12 || GameGet(G_ROOMY) != 4)
	{
		RoomSet(12,4,R_STATUS,5);
		return;
	}

	Message2(DLG_WITCH_1, COLOR_YELLOW);
	Message2(DLG_WITCH_2_M);
	Message1(DLG_WITCH_3_D);
	Message2(DLG_WITCH_4, COLOR_YELLOW);
	Message1(DLG_WITCH_5_D);
	Message2(DLG_WITCH_6, COLOR_YELLOW);
	Message1(DLG_WITCH_7_D);
	Message2(DLG_WITCH_8, COLOR_YELLOW);
	Message1(DLG_WITCH_9_D);

	pogieIdx = ObjFind(207);

	ObjSet(pogieIdx, O_TILE, 175);
	ObjSet(pogieIdx, O_W, 24);
	ObjSet(pogieIdx, O_H, 24);
	ObjSet(pogieIdx, O_MAP+2, 24);
	ObjSet(pogieIdx, O_MAP+3, 24);
	ObjSet(pogieIdx, O_TARGET, 212);

	witchIdx = ObjFind(210);
	smokeIdx = ObjFind(211);

	WaitFrames(52);

	ObjSet(smokeIdx, O_DISABLE, 0);
	ObjPlayAnimFrames( smokeIdx, {0,1,2,3,2,1,0} );
	ObjSet(smokeIdx, O_DISABLE, 1);
	ObjSet(witchIdx, O_DISABLE, 1);

	RoomSet(12,4,R_STATUS,7);
}

// Outside Dizzy's hut - Mayor
func ActionObject_204()
{
	mayorIdx = ObjFind(204);
	mayorStatus = ObjGet(mayorIdx,O_STATUS);
	if (mayorStatus==1)
	{
		Message1(DLG_MAYOR_14_D);
		Message2(DLG_MAYOR_15);
		Message1(DLG_MAYOR_16_D);
		Message2(DLG_MAYOR_17);
		Message1(DLG_MAYOR_18_D);
		Message2(DLG_MAYOR_19);
		Message1(DLG_MAYOR_20_D);
		ObjSet(mayorIdx, O_STATUS, 2);
	}
	else if (mayorStatus==2)
	{
		Message1(DLG_MAYOR_21_D);
		Message2(DLG_MAYOR_22);
		Message1(DLG_MAYOR_23_D);
		Message2(DLG_MAYOR_24);
		Message1(DLG_MAYOR_25_D);
		Message2(DLG_MAYOR_26);
		Message1(DLG_MAYOR_27_D);
		ObjSet(mayorIdx, O_DISABLE, 1);
		keyIdx = ObjFind(101);
		ObjSet(keyIdx, O_DISABLE, 0);
	}
	else
	{
		idxobj = OpenDialogInventory();
		if(idxobj!=-1) DropObject(idxobj);
	}
}

// Inside Munchkin hut - villager 1
func ActionObject_216()
{
	Message2(DLG_VILLAGER);
}

// Inside Munchkin hut - villager 2
func ActionObject_217()
{
	Message2(DLG_VILLAGER);
}

// Closed hut
func ActionObject_273()
{
	ClosedDoor();
}

// Yellow gate
func ActionObject_218()
{
	if (InventoryHasItem(101))
	{
		ActionItem();
	}
	else
	{
		PlayerPlayTurnBackForth();
		PlayerEnterIdle();
	}
}

func UseObject_218(idx)
{
	if (TryUseItem(idx, 101, 1, 1))
	{
		gateIdx = ObjFind(218);
		leftLeafIdx = BrushFind(219);
		rightLeafIdx = BrushFind(220);
		BrushSet(leftLeafIdx, O_X, BrushGet(leftLeafIdx, O_X)-8);
		BrushSet(rightLeafIdx, O_X, BrushGet(rightLeafIdx, O_X)+8);
		ObjSet(gateIdx, O_MATERIAL, MAT_DOOR);
		GameCommand(CMD_REFRESH);
	}
}

func UpdateRoom_15_4()
{
	fishIdx = ObjFind(222);
	AIUpdateFly(fishIdx);
}

func UpdateRoom_16_4()
{
	crowIdx = ObjFind(223);
	AIUpdateFly(crowIdx);
	crowIdx = ObjFind(224);
	AIUpdateFly(crowIdx);
}

// Red gate
func ActionObject_229()
{
	if (InventoryHasItem(104))
	{
		ActionItem();
	}
	else
	{
		PlayerPlayTurnBackForth();
		PlayerEnterIdle();
	}
}

func UseObject_229(idx)
{
	if (TryUseItem(idx, 104, 1, 1))
	{
		gateIdx = ObjFind(229);
		leftLeafIdx = BrushFind(227);
		rightLeafIdx = BrushFind(228);
		BrushSet(leftLeafIdx, O_X, BrushGet(leftLeafIdx, O_X)-8);
		BrushSet(rightLeafIdx, O_X, BrushGet(rightLeafIdx, O_X)+8);
		ObjSet(gateIdx, O_MATERIAL, MAT_DOOR);
		GameCommand(CMD_REFRESH);
	}
}

// Signpost
func UseObject_262(idx)
{
	if (TryUseItem(idx, 107, 1))
	{
		Message0(TXT_SIGNPOST);
		signTopIdx = BrushFind(263);
		bridgeIdx = BrushFind(264);
		BrushSet(signTopIdx, B_DRAW, 0);
		BrushSet(bridgeIdx, B_DRAW, 3);
		GameCommand(CMD_REFRESH);
	}
}

// Dozy first dialog
func CollideObject_235_1()
{
	dozyTriggerIdx = ObjFind(235);
	dozyTriggerStatus = ObjGet(dozyTriggerIdx,O_STATUS);
	if (dozyTriggerStatus==0)
	{
		Message2(DLG_DOZY_1);
		Message1(DLG_DOZY_2_D);
		Message2(DLG_DOZY_3);
		Message1(DLG_DOZY_4_D);
		Message2(DLG_DOZY_5);
		Message1(DLG_DOZY_6_D);
		Message2(DLG_DOZY_7);
		Message1(DLG_DOZY_8_D);
		ObjSet(dozyTriggerIdx,O_STATUS,1);
		UpdateDozyTile();
	}
}

func OpenRoom_16_4()
{
	ScrRequest( gs_fid("UpdateDozyTile") );
}

func UpdateDozyTile()
{
	dozyTriggerIdx = ObjFind(235);
	dozyTriggerStatus = ObjGet(dozyTriggerIdx,O_STATUS);
	if (dozyTriggerStatus==1)
	{
		dozyIdx = BrushFind(234);
		BrushSet(dozyIdx,B_TILE,176);
		WaitFrames(48);
		BrushSet(dozyIdx,B_TILE,177);
	}
}

// Hanging Dozy
func ActionObject_236()
{
	dozyTriggerIdx = ObjFind(235);
	dozyTriggerStatus = ObjGet(dozyTriggerIdx,O_STATUS);
	if (dozyTriggerStatus!=1)
	{
		idxobj = OpenDialogInventory();
		if(idxobj!=-1) DropObject(idxobj);
		return;
	}

	if (InventoryHasItem(102))
	{
		ActionItem();
	}
	else
	{
		Message1(DLG_DOZY_9_D);
		Message2(DLG_DOZY_10);
		Message1(DLG_DOZY_11_D);
		Message2(DLG_DOZY_12);
	}
}

func UseObject_236(idx)
{
	if (TryUseItem(idx, 102, 1, 1))
	{
		Message1(DLG_DOZY_13_D);
		Message2(DLG_DOZY_14);
		Message1(DLG_DOZY_15_D);
		Message2(DLG_DOZY_16);
		Message1(DLG_DOZY_17_D);
		Message2(DLG_DOZY_18);
		Message1(DLG_DOZY_19_D);
		Message2(DLG_DOZY_20);
		Message1(DLG_DOZY_21_D);
		Message2(DLG_DOZY_22);
		Message1(DLG_DOZY_23_D);
		dozyTriggerIdx = ObjFind(235);
		ObjSet(dozyTriggerIdx, O_STATUS, 2);
		dozyHangIdx = BrushFind(234);
		BrushSet(dozyHangIdx, B_DRAW, 0);
		dozyLieIdx = ObjFind(237);
		ObjSet(dozyLieIdx, O_DISABLE, 0);
	}
}

// Lying Dozy
func ActionObject_237()
{
	dozyIdx = ObjFind(237);
	dozyStatus = ObjGet(dozyIdx,O_STATUS);
	if (dozyStatus == 0)
	{
		if (InventoryHasItem(116))
		{
			ActionItem();
		}
		else
		{
			Message1(DLG_DOZY_24_D);
			Message2(DLG_DOZY_25);
			Message1(DLG_DOZY_26_D);
			Message2(DLG_DOZY_27);
			Message1(DLG_DOZY_28_D);
		}
	}
	else if (dozyStatus == 1)
	{
		Message1(DLG_DOZY_36_D);
	}
}

func UseObject_237(idx)
{
	if (TryUseItem(idx, 116, 1, 1))
	{
		Message1(DLG_DOZY_29_D);
		Message1(DLG_DOZY_30_D);
		Message2(DLG_DOZY_31);
		Message1(DLG_DOZY_32_D);
		Message2(DLG_DOZY_33);
		Message1(DLG_DOZY_34_D);
		Message2(DLG_DOZY_35);
		dozyIdx = ObjFind(237);
		ObjSet(dozyIdx, O_STATUS, 1);
	}
}

func UpdateRoom_6_4()
{
	spiderIdx = ObjFind(241);
	AIUpdateSpider(spiderIdx);
}

func UpdateRoom_6_3()
{
	batIdx = ObjFind(242);
	AIUpdateFly(batIdx);
}

func UpdateRoom_7_3()
{
	spiderIdx = ObjFind(243);
	AIUpdateSpider(spiderIdx);
}

func UpdateRoom_6_5()
{
	batIdx = ObjFind(250);
	AIUpdateFly(batIdx);
}

// Denzil dialogs
func ActionObject_253()
{
	denzilIdx = ObjFind(253);
	denzilStatus = ObjGet(denzilIdx,O_STATUS);
	if (denzilStatus==0)
	{
		Message2(DLG_DENZIL_1);
		Message1(DLG_DENZIL_2_D);
		Message2(DLG_DENZIL_3);
		Message1(DLG_DENZIL_4_D);
		Message2(DLG_DENZIL_5);
		Message1(DLG_DENZIL_6_D);
		Message2(DLG_DENZIL_7);
		Message1(DLG_DENZIL_8_D);
		ObjSet(denzilIdx, O_STATUS, 1);
	}
	else if (denzilStatus==1)
	{
		if (InventoryHasItem(105))
		{
			ActionItem();
		}
		else
		{
			Message1(DLG_DENZIL_9_D);
			Message2(DLG_DENZIL_10);
		}
	}
	else if (denzilStatus==2)
	{
		Message2(DLG_DENZIL_26);
		Message2(DLG_DENZIL_27);
		Message1(DLG_DENZIL_28_D);
		Message2(DLG_DENZIL_29);
	}
}

func UseObject_253(idx)
{
	if (TryUseItem(idx, 105, 1, 1))
	{
		Message1(DLG_DENZIL_11_D);
		Message2(DLG_DENZIL_12);
		Message1(DLG_DENZIL_13_D);
		Message2(DLG_DENZIL_14);
		Message2(DLG_DENZIL_15);
		Message1(DLG_DENZIL_16_D);
		Message2(DLG_DENZIL_17);
		Message1(DLG_DENZIL_18_D);
		Message2(DLG_DENZIL_19);
		Message1(DLG_DENZIL_20_D);
		Message2(DLG_DENZIL_21);
		Message1(DLG_DENZIL_22_D);
		Message2(DLG_DENZIL_23);
		Message1(DLG_DENZIL_24_D);
		Message2(DLG_DENZIL_25);
		axeIdx = ObjFind(107);
		denzilIdx = ObjFind(253);
		ObjSet(axeIdx, O_DISABLE, 0);
		ObjSet(denzilIdx, O_STATUS, 2);
	}
}

func UpdateRoom_5_3()
{
	batIdx = ObjFind(254);
	AIUpdateFly(batIdx);
	batIdx = ObjFind(255);
	AIUpdateFly(batIdx);
}

func UpdateRoom_5_5()
{
	snakeIdx = ObjFind(265);
	AIUpdateSnake(snakeIdx);
}

// Reset Tinker dialog
func OpenRoom_17_4()
{
	RoomSet(18,4,R_STATUS,0);
	tinkerIdx = ObjFind(268);
	tinkerStatus = ObjGet(tinkerIdx, O_STATUS);
	if (tinkerStatus == 3)
	{
		ObjSet(tinkerIdx, O_STATUS, 4);
	}
}

// Reset Tinker dialog
func OpenRoom_19_4()
{
	RoomSet(18,4,R_STATUS,0);
	tinkerIdx = ObjFind(268);
	tinkerStatus = ObjGet(tinkerIdx, O_STATUS);
	if (tinkerStatus == 1)
	{
		ObjSet(tinkerIdx, O_STATUS, 2);
	}
}

// Area near Tinker
func CollideObject_266_2()
{
	tinkerIdx = ObjFind(268);
	tinkerWallIdx = BrushFind(267);
	tinkerStatus = ObjGet(tinkerIdx, O_STATUS);
	roomStatus = RoomGet(18,4,R_STATUS);

	if (tinkerStatus == 0)
	{
		BrushSet(tinkerWallIdx, B_DRAW, 2);
		GameCommand(CMD_REFRESH);

		bandIdx = ObjFind(106);

		if (roomStatus == 0 || InventoryFind(bandIdx) != -1)
		{
			Message2(DLG_TINKER_1);
			Message2(DLG_TINKER_2);
			Message1(DLG_TINKER_3_D);
			RoomSet(18,4,R_STATUS,1);
			WaitFrames(8);

			if (InventoryFind(bandIdx) != -1)
			{
				InventorySub(bandIdx);
				Message1(DLG_TINKER_4_D);
				Message2(DLG_TINKER_5);
				BrushSet(tinkerWallIdx, B_DRAW, 0);
				ObjSet(tinkerIdx, O_STATUS, 1);
				GameCommand(CMD_REFRESH);
			}
		}
	}
	else if (tinkerStatus == 2)
	{
		BrushSet(tinkerWallIdx, B_DRAW, 2);
		GameCommand(CMD_REFRESH);

		bellIdx = ObjFind(113);

		if (roomStatus == 0 || InventoryFind(bellIdx) != -1)
		{
			Message2(DLG_TINKER_1);
			Message2(DLG_TINKER_6);
			Message1(DLG_TINKER_7_D);
			RoomSet(18,4,R_STATUS,1);
			WaitFrames(8);

			if (InventoryFind(bellIdx)!=-1)
			{
				InventorySub(bellIdx);
				Message1(DLG_TINKER_8_D);
				Message2(DLG_TINKER_5);
				BrushSet(tinkerWallIdx, B_DRAW, 0);
				ObjSet(tinkerIdx, O_STATUS, 3);
				GameCommand(CMD_REFRESH);
			}
		}
	}
	else if (tinkerStatus == 4)
	{
		BrushSet(tinkerWallIdx, B_DRAW, 2);
		GameCommand(CMD_REFRESH);

		maskIdx = ObjFind(111);
		maskX = ObjGet(maskIdx, O_X);
		maskY = ObjGet(maskIdx, O_Y);
		forbiddenTop = ObjGet(maskIdx, O_USER);
		forbiddenBottom = ObjGet(maskIdx, O_USER+1);
		forbiddenLeft = ObjGet(maskIdx, O_USER+2);
		forbiddenRight = ObjGet(maskIdx, O_USER+3);
		
		if (maskX > forbiddenLeft && maskX < forbiddenRight && maskY > forbiddenTop && maskY < forbiddenBottom)
		{
			ObjSet(maskIdx, O_X, ObjGet(maskIdx,O_USER+4));
			ObjSet(maskIdx, O_Y, ObjGet(maskIdx,O_USER+5));
		}

		if (roomStatus == 0 || InventoryFind(maskIdx)!=-1)
		{
			Message2(DLG_TINKER_1);
			Message2(DLG_TINKER_9);
			Message1(DLG_TINKER_10_D);
			RoomSet(18,4,R_STATUS,1);
			WaitFrames(8);

			if (InventoryFind(maskIdx)!=-1)
			{
				InventorySub(maskIdx);
				Message1(DLG_TINKER_11_D);
				Message2(DLG_TINKER_5);
				BrushSet(tinkerWallIdx, B_DRAW, 0);
				ObjSet(tinkerIdx, O_STATUS, 5);
				GameCommand(CMD_REFRESH);
			}
		}
	}
}

// Tinker
func ActionObject_268()
{
	tinkerIdx = ObjFind(268);
	tinkerStatus = ObjGet(tinkerIdx, O_STATUS);
	if (tinkerStatus < 5)
	{
		idxobj = OpenDialogInventory();
		if(idxobj!=-1)
		{
			WrongItemDialog();
		}
	}
	else if (tinkerStatus == 5)
	{
		Message2(DLG_TINKER_12);
		Message2(DLG_TINKER_13);
		Message1(DLG_TINKER_14_D);
		ObjSet(tinkerIdx, O_STATUS, 6);
	}
	else if (tinkerStatus == 6)
	{
		if (InventoryHasItem(120))
		{
			ActionItem();
		}
		else
		{
			Message2(DLG_TINKER_12);
			Message2(DLG_TINKER_13);
			Message1(DLG_TINKER_14_D);
		}
	}
	else if (tinkerStatus == 7)
	{
		Message2(DLG_TINKER_12);
		Message2(DLG_TINKER_17);
		Message1(DLG_TINKER_18_D);
		ObjSet(tinkerIdx, O_STATUS, 8);
	}
	else if (tinkerStatus == 8)
	{
		if (InventoryHasItem(122))
		{
			ActionItem();
		}
		else
		{
			Message2(DLG_TINKER_12);
			Message2(DLG_TINKER_17);
			Message1(DLG_TINKER_18_D);
		}
	}
	else if (tinkerStatus == 9)
	{
		Message2(DLG_TINKER_12);
		Message2(DLG_TINKER_21);
		Message1(DLG_TINKER_22_D);
		ObjSet(tinkerIdx, O_STATUS, 10);
	}
	else if (tinkerStatus == 10)
	{
		if (InventoryHasItem(125))
		{
			ActionItem();
		}
		else
		{
			Message2(DLG_TINKER_12);
			Message2(DLG_TINKER_21);
			Message1(DLG_TINKER_22_D);
		}
	}
	else if (tinkerStatus == 11)
	{
		Message2(DLG_TINKER_12);
		Message2(DLG_TINKER_25);
		Message1(DLG_TINKER_26_D);
		ObjSet(tinkerIdx, O_STATUS, 12);
	}
	else if (tinkerStatus == 12)
	{
		if (InventoryHasItem(134))
		{
			ActionItem();
		}
		else
		{
			Message2(DLG_TINKER_12);
			Message2(DLG_TINKER_25);
			Message1(DLG_TINKER_26_D);
		}
	}
	else if (tinkerStatus == 13)
	{
		Message1(DLG_TINKER_29_D);
		Message2(DLG_TINKER_30);
	}
}

func UseObject_268(idx)
{
	tinkerIdx = ObjFind(268);
	tinkerStatus = ObjGet(tinkerIdx, O_STATUS);
	if (tinkerStatus == 6)
	{
		if (TryUseItem(idx, 120, 1, 1))
		{
			Message1(DLG_TINKER_15_D);
			Message2(DLG_TINKER_16);
			ticketIdx = ObjFind(123);
			ObjSet(ticketIdx, O_DISABLE, 0);
			coinIdx = ObjFind(330);
			ObjSet(coinIdx, O_DISABLE, 0);
			ObjSet(tinkerIdx, O_STATUS, 7);
		}
	}
	else if (tinkerStatus == 8)
	{
		if (TryUseItem(idx, 122, 1, 1))
		{
			Message1(DLG_TINKER_19_D);
			Message2(DLG_TINKER_20);
			keyIdx = ObjFind(124);
			ObjSet(keyIdx, O_DISABLE, 0);
			coinIdx = ObjFind(331);
			ObjSet(coinIdx, O_DISABLE, 0);
			ObjSet(tinkerIdx, O_STATUS, 9);
		}
	}
	else if (tinkerStatus == 10)
	{
		if (TryUseItem(idx, 125, 1, 1))
		{
			Message1(DLG_TINKER_23_D);
			Message2(DLG_TINKER_24);
			pickaxeIdx = ObjFind(128);
			ObjSet(pickaxeIdx, O_DISABLE, 0);
			coinIdx = ObjFind(335);
			ObjSet(coinIdx, O_DISABLE, 0);
			ObjSet(tinkerIdx, O_STATUS, 11);
		}
	}
	else if (tinkerStatus == 12)
	{
		if (TryUseItem(idx, 134, 1, 1))
		{
			Message1(DLG_TINKER_27_D);
			Message2(DLG_TINKER_28);
			paperIdx = ObjFind(135);
			ObjSet(paperIdx, O_DISABLE, 0);
			coinIdx = ObjFind(411);
			ObjSet(coinIdx, O_DISABLE, 0);
			ObjSet(tinkerIdx, O_STATUS, 13);
		}
	}
}

func UpdateRoom_20_3()
{
	crowIdx = ObjFind(306);
	AIUpdateFly(crowIdx);
}

func UpdateRoom_9_1()
{
	crowIdx = ObjFind(274);
	AIUpdateFly(crowIdx);
}

func UpdateRoom_8_1()
{
	snakeIdx = ObjFind(275);
	AIUpdateSnake(snakeIdx);
}

func UpdateRoom_8_0()
{
	crowIdx = ObjFind(276);
	AIUpdateFly(crowIdx);
}

func UpdateRoom_11_1()
{
	spiderIdx = ObjFind(283);
	AIUpdateSpider(spiderIdx);
}

// Donkey dialogs
func ActionObject_301()
{
	donkeyIdx = ObjFind(301);
	donkeyStatus = ObjGet(donkeyIdx,O_STATUS);
	if (donkeyStatus==0)
	{
		Message1(DLG_DONKEY_1_D);
		Message2(DLG_DONKEY_2);
		Message1(DLG_DONKEY_3_D);
		Message2(DLG_DONKEY_4);
		Message1(DLG_DONKEY_5_D);
		Message2(DLG_DONKEY_6);
		bandIdx = ObjFind(106);
		ObjSet(bandIdx, O_DISABLE, 0);
		ObjSet(donkeyIdx, O_STATUS, 1);
	}
	else if (donkeyStatus==1)
	{
		Message1(DLG_DONKEY_7_D);
		Message2(DLG_DONKEY_8);
		Message2(DLG_DONKEY_9);
		Message1(DLG_DONKEY_10_D);
		Message2(DLG_DONKEY_11);
		Message1(DLG_DONKEY_12_D);
		Message2(DLG_DONKEY_13);
		Message1(DLG_DONKEY_14_D);
		ObjSet(donkeyIdx, O_STATUS, 2);
	}
	else if (donkeyStatus==2)
	{
		ActionItem();
	}
	else if (donkeyStatus==3)
	{
		Message1(DLG_DONKEY_26_D);
		Message2(DLG_DONKEY_27);
		Message1(DLG_DONKEY_28_D);
		Message2(DLG_DONKEY_29);
		ObjSet(donkeyIdx, O_STATUS, 4);
		ObjSet(donkeyIdx, O_CLASS, 0);
	}
}

func UseObject_301(idx)
{
	if (TryUseItem(idx, 119))
	{
		spellIdx = ObjFind(131);
		if (InventoryFind(spellIdx)!=-1)
		{
			InventorySub(spellIdx);
			Message1(DLG_DONKEY_15_D);
			Message2(DLG_DONKEY_16);
			Message1(DLG_DONKEY_17_D);
			Message2(DLG_DONKEY_18);
			Message1(DLG_DONKEY_19_D);
			Message2(DLG_DONKEY_20);
			Message1(DLG_DONKEY_21_D);
			Message2(DLG_DONKEY_22);
			Message2(DLG_DONKEY_23);
			Message1(DLG_DONKEY_24_D);
			Message2(DLG_DONKEY_25);
			bitcoinIdx = ObjFind(132);
			ObjSet(bitcoinIdx, O_DISABLE, 0);
			coinIdx = ObjFind(397);
			ObjSet(coinIdx, O_DISABLE, 0);
			daisyIdx = ObjFind(344);
			ObjSet(daisyIdx, O_STATUS, 3);
			donkeyIdx = ObjFind(301);
			ObjSet(donkeyIdx, O_FRAME, 1);
			ObjSet(donkeyIdx, O_STATUS, 3);
		}
		else
		{
			DropObject(idx);
		}
	}
}

// Bridge lever
func ActionObject_284()
{
	leverIdx = ObjFind(284);
	leverStatus = ObjGet(leverIdx,O_STATUS);

	if (leverStatus == 0)
	{
		if (InventoryHasItem(110))
		{
			ActionItem();
		}
		else
		{
			OpenDialogMessage(TXT_LEVER, COLOR_RED);
		}
	}
	else if (leverStatus == 1)
	{
		waypointIdx = ObjFind(294);
		ObjSet(waypointIdx,O_TARGET,0);
		ObjSet(leverIdx,O_STATUS,2);
		ObjSet(leverIdx,O_FRAME,0);
	}
	else if (leverStatus == 2)
	{
		bridge1Idx = ObjFind(288);
		if (ObjGet(bridge1Idx, O_TARGET) == 0)
		{
			waypointIdx = ObjFind(294);
			ObjSet(bridge1Idx,O_TARGET,289);
			ObjSet(waypointIdx,O_TARGET,289);
			ObjSet(leverIdx,O_STATUS,1);
			ObjSet(leverIdx,O_FRAME,1);
		}
	}
}

func UseObject_284(idx)
{
	leverIdx = ObjFind(284);
	leverStatus = ObjGet(leverIdx,O_STATUS);
	if (leverStatus == 0)
	{
		if (TryUseItem(idx, 110, 1, 1))
		{
			ObjSet(leverIdx,O_STATUS,1);
		}
	}
}

// Moving bridge
func UpdateRoom_7_5()
{
	leverIdx = ObjFind(284);

	if (ObjGet(leverIdx, O_STATUS) == 0)
	{
		return;
	}

	bridge1Idx = ObjFind(288);
	bridge2Idx = ObjFind(295);
	bridge3Idx = ObjFind(299);

	AIUpdateTrain(bridge1Idx);
	AIUpdateTrain(bridge2Idx);
	AIUpdateTrain(bridge3Idx);

	bridge1Target = ObjGet(bridge1Idx, O_TARGET);

	if (bridge1Target == 289)
	{
		ObjSet(bridge2Idx, O_TARGET, 296);
		ObjSet(bridge3Idx, O_TARGET, 296);
	}
	else if (bridge1Target == 290)
	{
		ObjSet(bridge2Idx, O_TARGET, 297);
	}
	else if (bridge1Target == 293)
	{
		ObjSet(bridge2Idx, O_TARGET, 296);
	}
	else if (bridge1Target == 294)
	{
		ObjSet(bridge2Idx, O_TARGET, 298);
		ObjSet(bridge3Idx, O_TARGET, 298);
	}
}

func CollideObject_376_1()
{
	respawnIdx = ObjFind(377);
	PlayerSet(P_XSAFE,ObjGet(respawnIdx,O_X));
	PlayerSet(P_YSAFE,ObjGet(respawnIdx,O_Y));
}

func UpdateRoom_18_6()
{
	crowIdx = ObjFind(300);
	AIUpdateFly(crowIdx);
}

// Jester dialogs
func ActionObject_304()
{
	jesterIdx = ObjFind(304);
	jesterStatus = ObjGet(jesterIdx,O_STATUS);
	if (jesterStatus==0)
	{
		Message1(DLG_JESTER_1_D);
		Message2(DLG_JESTER_2);
		Message1(DLG_JESTER_3_D);
		Message2(DLG_JESTER_4);
		Message1(DLG_JESTER_5_D);
		ObjSet(jesterIdx, O_STATUS, 1);
	}
	else if (jesterStatus==1)
	{
		if (InventoryHasItem(121))
		{
			ActionItem();
		}
		else
		{
			Message2(DLG_JESTER_6);
			Message1(DLG_JESTER_7_D);
		}
	}
	else if (jesterStatus==2)
	{
		Message2(DLG_JESTER_15);
	}
}

func UseObject_304(idx)
{
	jesterIdx = ObjFind(304);
	jesterStatus = ObjGet(jesterIdx,O_STATUS);
	if (jesterStatus==1)
	{
		if (TryUseItem(idx, 121, 1, 1))
		{
			Message1(DLG_JESTER_8_D);
			Message2(DLG_JESTER_9);
			Message1(DLG_JESTER_10_D);
			Message2(DLG_JESTER_11);
			Message1(DLG_JESTER_12_D);
			Message2(DLG_JESTER_13);
			Message1(DLG_JESTER_14_D);
			diceIdx = ObjFind(122);
			ObjSet(diceIdx, O_DISABLE, 0);
			ObjSet(jesterIdx, O_STATUS, 2);
		}
	}
}

// Dora dialogs
func ActionObject_305()
{
	doraIdx = ObjFind(305);
	doraStatus = ObjGet(doraIdx,O_STATUS);
	if (doraStatus==0)
	{
		Message1(DLG_DORA_1_D);
		Message2(DLG_DORA_2);
		Message1(DLG_DORA_3_D);
		Message2(DLG_DORA_4);
		Message1(DLG_DORA_5_D);
		Message2(DLG_DORA_6);
		Message1(DLG_DORA_7_D);
		Message2(DLG_DORA_8);
		Message1(DLG_DORA_9_D);
		ObjSet(doraIdx, O_STATUS, 1);
	}
	else if (doraStatus==1)
	{
		dragonVisited = RoomGet(0,5,R_VISITED);
		if (dragonVisited == 0)
		{
			Message1(DLG_DORA_10_D);
			Message2(DLG_DORA_11);
			Message1(DLG_DORA_12_D);
		}
		else
		{
			Message1(DLG_DORA_13_D);
			Message2(DLG_DORA_14);
			Message1(DLG_DORA_15_D);
			Message2(DLG_DORA_16);
			Message1(DLG_DORA_17_D);
			Message2(DLG_DORA_18);
			Message1(DLG_DORA_19_D);
			Message2(DLG_DORA_20);
			Message1(DLG_DORA_21_D);
			Message2(DLG_DORA_22);
			Message2(DLG_DORA_23);
			Message1(DLG_DORA_24_D);
			ObjSet(doraIdx, O_STATUS, 2);
		}
	}
	else if (doraStatus==2)
	{
		if (InventoryHasItem(109))
		{
			ActionItem();
		}
		else
		{
			Message2(DLG_DORA_25);
			Message1(DLG_DORA_26_D);
		}
	}
	else if (doraStatus==3)
	{
		if (InventoryHasItem(127))
		{
			ActionItem();
		}
		else
		{
			Message2(DLG_DORA_33);
			Message1(DLG_DORA_34_D);
		}
	}
	else if (doraStatus==4)
	{
		Message2(DLG_DORA_43);
		Message1(DLG_DORA_44_D);
		Message2(DLG_DORA_45);
		Message1(DLG_DORA_46_D);
		Message2(DLG_DORA_47);
	}
}

func UseObject_305(idx)
{
	doraIdx = ObjFind(305);
	doraStatus = ObjGet(doraIdx,O_STATUS);
	if (doraStatus == 2)
	{
		if (TryUseItem(idx, 109, 1, 1))
		{
			Message1(DLG_DORA_27_D);
			Message2(DLG_DORA_28);
			Message2(DLG_DORA_29);
			Message1(DLG_DORA_30_D);
			Message2(DLG_DORA_31);
			Message2(DLG_DORA_32);
			potionIdx = ObjFind(126);
			ObjSet(potionIdx, O_DISABLE, 0);
			ObjSet(doraIdx, O_STATUS, 3);
		}
	}
	else if (doraStatus == 3)
	{
		if (TryUseItem(idx, 127, 1, 1))
		{
			Message1(DLG_DORA_35_D);
			Message2(DLG_DORA_36);
			Message1(DLG_DORA_37_D);
			Message2(DLG_DORA_38);
			Message1(DLG_DORA_39_D);
			Message2(DLG_DORA_40);
			Message2(DLG_DORA_41);
			Message1(DLG_DORA_42_D);
			spellIdx = ObjFind(131);
			ObjSet(spellIdx, O_DISABLE, 0);
			ObjSet(doraIdx, O_TILE, 191);
			ObjSet(doraIdx, O_STATUS, 4);
		}
	}
}

func UseObject_307(idx)
{
	ActionWaterfall(idx);
}

func UseObject_308(idx)
{
	ActionWaterfall(idx);
}

func ActionWaterfall(idx)
{
	if (TryUseItem(idx, 108, 1))
	{
		Message0(TXT_WATERFALL);
		fullBucketIdx = ObjFind(114);
		InventoryAdd(fullBucketIdx);
	}
}

func UpdateRoom_4_4()
{
	snakeIdx = ObjFind(309);
	AIUpdateSnake(snakeIdx);
}

func UpdateRoom_10_5()
{
	fishIdx = ObjFind(310);
	AIUpdateFly(fishIdx);
}

func UpdateRoom_11_5()
{
	crowIdx = ObjFind(311);
	AIUpdateFly(crowIdx);
	crowIdx = ObjFind(312);
	AIUpdateFly(crowIdx);
}

// Dylan dialogs
func ActionObject_313()
{
	dylanIdx = ObjFind(313);
	dylanStatus = ObjGet(dylanIdx,O_STATUS);
	if (dylanStatus==0)
	{
		Message2(DLG_DYLAN_1);
		Message1(DLG_DYLAN_2_D);
		Message2(DLG_DYLAN_3);
		Message1(DLG_DYLAN_4_D);
		Message2(DLG_DYLAN_5);
		Message1(DLG_DYLAN_6_D);
		Message2(DLG_DYLAN_7);
		Message1(DLG_DYLAN_8_D);
		Message2(DLG_DYLAN_9);
		Message1(DLG_DYLAN_10_D);
		Message2(DLG_DYLAN_11);
		Message1(DLG_DYLAN_12_D);
		Message2(DLG_DYLAN_13);
		Message1(DLG_DYLAN_14_D);
		Message2(DLG_DYLAN_15);
		tiaraIdx = ObjFind(117);
		ObjSet(tiaraIdx, O_DISABLE, 0);
		ObjSet(dylanIdx, O_STATUS, 1);
	}
	else if (dylanStatus==1)
	{
		Message2(DLG_DYLAN_16);
		Message1(DLG_DYLAN_17_D);
		Message2(DLG_DYLAN_18);
		Message1(DLG_DYLAN_19_D);
		Message2(DLG_DYLAN_20);
		ObjSet(dylanIdx, O_STATUS, 2);
	}
	else if (dylanStatus==2)
	{
		witchIdx = ObjFind(329);
		witchStatus = ObjGet(witchIdx, O_STATUS);
		if (witchStatus==2)
		{
			Message2(DLG_DYLAN_21);
			Message1(DLG_DYLAN_22_D);
			Message2(DLG_DYLAN_23);
			Message1(DLG_DYLAN_24_D);
			Message2(DLG_DYLAN_25);
			Message1(DLG_DYLAN_26_D);
			Message2(DLG_DYLAN_27);
			Message1(DLG_DYLAN_28_D);
			Message2(DLG_DYLAN_29);
			Message1(DLG_DYLAN_30_D);
			Message2(DLG_DYLAN_31);
			Message1(DLG_DYLAN_32_D);
			Message2(DLG_DYLAN_33);
			Message1(DLG_DYLAN_34_D);
			Message2(DLG_DYLAN_35);
			Message1(DLG_DYLAN_36);
			Message2(DLG_DYLAN_37_D);
			ObjSet(dylanIdx, O_STATUS, 3);
			ObjSet(dylanIdx, O_DISABLE, 1);
			coinIdx = ObjFind(419);
			ObjSet(coinIdx, O_DISABLE, 0);
			ObjSet(witchIdx, O_STATUS, 3);
		}
		else
		{
			Message2(DLG_DYLAN_16);
			Message1(DLG_DYLAN_17_D);
			Message2(DLG_DYLAN_18);
			Message1(DLG_DYLAN_19_D);
			Message2(DLG_DYLAN_20);
		}
	}
}

// Daisy dialogs
func ActionObject_344()
{
	daisyIdx = ObjFind(344);
	daisyStatus = ObjGet(daisyIdx,O_STATUS);
	if (daisyStatus==0)
	{
		Message1(DLG_DAISY_2_D);
		Message2(DLG_DAISY_3);
		Message1(DLG_DAISY_4_D);
		Message2(DLG_DAISY_5);
		Message1(DLG_DAISY_6_D);
		Message2(DLG_DAISY_7);
		Message1(DLG_DAISY_8_D);
		Message2(DLG_DAISY_9);
		Message1(DLG_DAISY_10_D);
		ObjSet(daisyIdx, O_STATUS, 1);
		ObjSet(daisyIdx, O_TILE, 190);
		ObjSet(daisyIdx, O_DELAY, 10);
	}
	else if (daisyStatus==1)
	{
		if (InventoryHasItem(117))
		{
			ActionItem();
		}
		else
		{
			Message2(DLG_DAISY_11);
			Message1(DLG_DAISY_12_D);
			Message2(DLG_DAISY_13);
			Message1(DLG_DAISY_14_D);
			Message2(DLG_DAISY_15);
		}
	}
	else if (daisyStatus==2)
	{
		Message1(DLG_DAISY_22_D);
		Message2(DLG_DAISY_23);
		Message1(DLG_DAISY_24_D);
	}
	else if (daisyStatus==3)
	{
		if (InventoryHasItem(119))
		{
			ActionItem();
		}
		else
		{
			Message1(DLG_DAISY_22_D);
			Message2(DLG_DAISY_23);
			Message1(DLG_DAISY_24_D);
		}
	}
	else if (daisyStatus==4)
	{
		Message2(DLG_DAISY_27);
	}
}

func UseObject_344(idx)
{
	daisyIdx = ObjFind(344);
	daisyStatus = ObjGet(daisyIdx,O_STATUS);
	if (daisyStatus==1)
	{
		if (TryUseItem(idx, 117, 1, 1))
		{
			Message1(DLG_DAISY_16_D);
			Message2(DLG_DAISY_17);
			Message1(DLG_DAISY_18_D);
			Message2(DLG_DAISY_19);
			Message1(DLG_DAISY_20_D);
			Message2(DLG_DAISY_21);
			wandIdx = ObjFind(119);
			ObjSet(wandIdx, O_DISABLE, 0);
			ObjSet(daisyIdx, O_STATUS, 2);
		}
	}
	else if (daisyStatus==3)
	{
		if (TryUseItem(idx, 119, 1, 1))
		{
			Message1(DLG_DAISY_25_D);
			Message2(DLG_DAISY_26);
			keyIdx = ObjFind(136);
			ObjSet(keyIdx, O_DISABLE, 0);
			ObjSet(daisyIdx, O_TILE, 171);
			ObjSet(daisyIdx, O_DELAY, 5);
			ObjSet(daisyIdx, O_STATUS, 4);
		}
	}
}

// Crystal palace door
func ActionObject_321()
{
	doorIdx = ObjFind(321);
	doorStatus = ObjGet(doorIdx,O_STATUS);
	if (doorStatus==0)
	{
		Message1(TXT_CRYSTAL_DOOR_D);
	}
}

// Spec dialogs
func ActionObject_323()
{
	specIdx = ObjFind(323);
	specStatus = ObjGet(specIdx,O_STATUS);

	if (specStatus == 0)
	{
		ActionSpecComm();
	}
	else if (specStatus == 1)
	{
		if (InventoryHasItem(112) || InventoryHasItem(115))
		{
			ActionItem();
		}
		else
		{
			Message2(DLG_SPEC_4, COLOR_YELLOW);
			Message1(DLG_SPEC_5_D);
			Message2(DLG_SPEC_6, COLOR_YELLOW);
		}
	}
	else if (specStatus == 2)
	{
		Message2(DLG_SPEC_11, COLOR_YELLOW);
	}
}

func UseObject_323(idx)
{
	specIdx = ObjFind(323);
	specStatus = ObjGet(specIdx,O_STATUS);

	if (specStatus == 1)
	{
		if (idx==ObjFind(112))
		{
			InventorySub(idx);
			Message1(DLG_SPEC_9_D);
			Message2(DLG_SPEC_10, COLOR_YELLOW);
			ObjSet(specIdx, O_STATUS, 2);
		}
		else if (idx==ObjFind(115))
		{
			Message1(DLG_SPEC_7_D);
			Message2(DLG_SPEC_8, COLOR_YELLOW);
		}
		else
		{
			WrongItemDialog();
		}
	}
}

// Comm dialogs
func ActionObject_324()
{
	commIdx = ObjFind(324);
	commStatus = ObjGet(commIdx,O_STATUS);

	if (commStatus == 0)
	{
		ActionSpecComm();
	}
	else if (commStatus == 1)
	{
		if (InventoryHasItem(112) || InventoryHasItem(115))
		{
			ActionItem();
		}
		else
		{
			Message1(DLG_COMM_7_D);
			Message2(DLG_COMM_8);
		}
	}
	else if (commStatus == 2)
	{
		Message2(DLG_COMM_13);
	}
}

func UseObject_324(idx)
{
	commIdx = ObjFind(324);
	commStatus = ObjGet(commIdx,O_STATUS);

	if (commStatus == 1)
	{
		if (idx==ObjFind(115))
		{
			InventorySub(idx);
			Message1(DLG_COMM_11_D);
			Message2(DLG_COMM_12);
			ObjSet(commIdx, O_STATUS, 2);
		}
		else if (idx==ObjFind(112))
		{
			Message1(DLG_COMM_9_D);
			Message2(DLG_COMM_10);
		}
		else
		{
			WrongItemDialog();
		}
	}
}

func ActionSpecComm()
{
	Message2(DLG_SPECCOMM_1_S, COLOR_YELLOW);
	Message1(DLG_SPECCOMM_2_D);
	Message2(DLG_SPECCOMM_3_S, COLOR_YELLOW);
	Message2(DLG_SPECCOMM_4_C);
	Message2(DLG_SPECCOMM_5_S, COLOR_YELLOW);
	Message2(DLG_SPECCOMM_6_C);
	Message2(DLG_SPECCOMM_7_S, COLOR_YELLOW);
	Message1(DLG_SPECCOMM_8_D);
	Message1(DLG_SPECCOMM_9_D);
	Message2(DLG_SPECCOMM_10_C);
	Message2(DLG_SPECCOMM_11_S, COLOR_YELLOW);
	Message1(DLG_SPECCOMM_12_D);
	Message2(DLG_SPECCOMM_13_S, COLOR_YELLOW);
	Message2(DLG_SPECCOMM_14_C);
	Message1(DLG_SPECCOMM_15_D);
	Message2(DLG_SPECCOMM_16_S, COLOR_YELLOW);

	specIdx = ObjFind(323);
	commIdx = ObjFind(324);
	ObjSet(specIdx, O_STATUS, 1);
	ObjSet(commIdx, O_STATUS, 1);
}

// Emerald city door
func ActionObject_325()
{
	doorIdx = ObjFind(325);
	doorStatus = ObjGet(doorIdx,O_STATUS);
	specIdx = ObjFind(323);
	specStatus = ObjGet(specIdx,O_STATUS);
	commIdx = ObjFind(324);
	commStatus = ObjGet(commIdx,O_STATUS);

	if (doorStatus<2 && specStatus==2 && commStatus==2)
	{
		ObjSet(doorIdx, O_STATUS, 2);
	}
	else if (commStatus==2 && doorStatus==1)
	{
		ObjSet(doorIdx, O_STATUS, 0);
	}
	else if (specStatus==2 && doorStatus==0)
	{
		ObjSet(doorIdx, O_STATUS, 1);
	}

	doorStatus = ObjGet(doorIdx,O_STATUS);

	if (specStatus<2 && doorStatus==0)
	{
		Message2(DLG_SPEC_1, COLOR_YELLOW);
		Message1(DLG_SPEC_2_D);
		Message2(DLG_SPEC_3, COLOR_YELLOW);

		if (commStatus<2)
		{
			ObjSet(doorIdx, O_STATUS, 1);
		}
	}
	else if (commStatus<2 && doorStatus==1)
	{
		Message2(DLG_COMM_1);
		Message1(DLG_COMM_2_D);
		Message2(DLG_COMM_3);
		Message1(DLG_COMM_4_D);
		Message2(DLG_COMM_5);
		Message1(DLG_COMM_6_D);

		if (specStatus<2)
		{
			ObjSet(doorIdx, O_STATUS, 0);
		}
	}
	else if (doorStatus == 2)
	{
		if (InventoryHasItem(118))
		{
			ActionItem();
		}
		else
		{
			Message0(TXT_EMERALD_DOOR);
		}
	}
}

func UseObject_325(idx)
{
	if (TryUseItem(idx, 118, 1, 1))
	{
		doorIdx = ObjFind(325);
		Message0(TXT_EMERALD_DOOR_2);
		ObjSet(doorIdx, O_STATUS, 3);
		leftLeafIdx = BrushFind(326);
		rightLeafIdx = BrushFind(327);
		BrushSet(leftLeafIdx, O_MAP, BrushGet(leftLeafIdx, O_MAP)-16);
		BrushSet(leftLeafIdx, O_MAP+2, BrushGet(leftLeafIdx, O_MAP+2)-16);
		BrushSet(leftLeafIdx, O_X, BrushGet(leftLeafIdx, O_X)-8);
		BrushSet(rightLeafIdx, O_MAP, BrushGet(rightLeafIdx, O_MAP)+16);
		BrushSet(rightLeafIdx, O_MAP+2, BrushGet(rightLeafIdx, O_MAP+2)+16);
		BrushSet(rightLeafIdx, O_X, BrushGet(rightLeafIdx, O_X)+8);
		ObjSet(doorIdx, O_STATUS, 3);
		ObjSet(doorIdx, O_MATERIAL, MAT_DOOR);
		GameCommand(CMD_REFRESH);
	}
}

func UpdateRoom_1_5()
{
	batIdx = ObjFind(332);
	AIUpdateFly(batIdx);
}

// Secret door
func ActionObject_333()
{
	doorIdx = ObjFind(333);
	doorStatus = ObjGet(doorIdx,O_STATUS);
	if (doorStatus==0)
	{
		if (InventoryHasItem(105))
		{
			ActionItem();
		}
		else
		{
			Message0(TXT_SECRET_DOOR);
		}
	}
}

func UseObject_333(idx)
{
	if (TryUseItem(idx, 105, 0, 1))
	{
		doorIdx = ObjFind(333);
		ObjSet(doorIdx, O_STATUS, 1);
		ObjSet(doorIdx, O_MATERIAL, MAT_DOOR);
		GameCommand(CMD_REFRESH);
	}
}

// Boulder
func UseObject_338(idx)
{
	if (TryUseItem(idx, 128, 1))
	{
		Message0(TXT_BOULDER);
		boulderIdx = BrushFind(336);
		BrushSet(boulderIdx, B_DRAW, 0);
		boulderWallIdx = BrushFind(337);
		BrushSet(boulderWallIdx, B_DRAW, 0);
		GameCommand(CMD_REFRESH);
	}
}

// Tiger
func UseObject_341(idx)
{
	if (TryUseItem(idx, 129, 1, 1))
	{
		doorIdx = ObjFind(341);
		Message0(TXT_EYE);
		mouthIdx = BrushFind(339);
		BrushSet(mouthIdx, O_Y, BrushGet(mouthIdx, O_Y)+8);
		eyeIdx = BrushFind(340);
		BrushSet(eyeIdx, B_DRAW, 0);
		ObjSet(doorIdx, O_MATERIAL, MAT_DOOR);
		GameCommand(CMD_REFRESH);
	}
}

// Exit from the secret tunnel
func CollideObject_322_1()
{
	exitIdx = ObjFind(322);
	exitStatus = ObjGet(exitIdx,O_STATUS);
	if (exitStatus == 0)
	{
		doorIdx = ObjFind(321);
		doorStatus = ObjGet(doorIdx,O_STATUS);
		Message1(TXT_TUNNEL_DOOR_D);
		ObjSet(doorIdx, O_MATERIAL, MAT_DOOR);
		ObjSet(exitIdx,O_STATUS,1);
		ObjSet(doorIdx,O_STATUS,1);
		GameCommand(CMD_REFRESH);
	}
}

// Random color for dragon
func CloseRoom_0_5()
{
	dragonIdx = BrushFind(345);
	dragonMouthIdx = BrushFind(347);
	rand = gs_rand(4);
	dragonTile = 156 + rand;
	dragonMouthTile = 160;
	if (rand > 1)
	{
		dragonMouthTile++;
	}
	BrushSet(dragonIdx, O_TILE, dragonTile);
	BrushSet(dragonMouthIdx, O_TILE, dragonMouthTile);
}

func UpdateRoom_0_5()
{
	dragonIdx = BrushFind(345);
	dragonStatus = BrushGet(dragonIdx, O_STATUS);
	if (dragonStatus < 2)
	{
		// Update dragon breath
		
		fireIdx = ObjFind(354);
		AIHomingShot(fireIdx);
		
		// Animate dragon's eyes
		
		dragonEyesIdx = BrushFind(346);
		delay = BrushGet(dragonEyesIdx, O_DELAY);
		frames = {0,0,0,0,0,0,0,1,0,1};
		newFrameIndex = (GameFrame() % (sizeof(frames) * delay)) / delay;
		BrushSet(dragonEyesIdx, O_FRAME, frames[newFrameIndex]);
		
		// Dragon breath
		if (dragonStatus == 1)
		{
			// Animate dragon's mouth
			
			dragonMouthIdx = BrushFind(347);
			delay = BrushGet(dragonMouthIdx, O_DELAY);
			frameCounter = BrushGet(dragonMouthIdx, O_USER);
			newFrameIndex = 0;
			if (frameCounter < delay)
			{
				newFrameIndex = 1;
				frameCounter++;
			}
			else
			{
				frameCounter = 0;
				BrushSet(dragonIdx, O_STATUS, 0);
			}
			BrushSet(dragonMouthIdx, O_USER, frameCounter);
			BrushSet(dragonMouthIdx, O_FRAME, newFrameIndex);
		}
	}
	else if (dragonStatus == 2)
	{
		// Animate sleeping dragon's mouth
		
		dragonSleepMouthIdx = BrushFind(349);
		delay = BrushGet(dragonSleepMouthIdx, O_DELAY);
		frames = {0,1};
		newFrameIndex = (GameFrame() % (sizeof(frames) * delay)) / delay;
		BrushSet(dragonSleepMouthIdx, O_FRAME, frames[newFrameIndex]);
	}
}

func UseObject_350(idx)
{
	ActionDragon(idx);
}

func UseObject_355(idx)
{
	ActionDragon(idx);
}

func ActionDragon(idx)
{
	if (TryUseItem(idx, 126, 1))
	{
		vaporIdx = ObjFind(351);
	
		ObjSet(vaporIdx, O_DISABLE, 0);
		ObjPlayAnimFrames(vaporIdx, {0,1,2,3,2,1,0,1,2,3,2,1,0});
		ObjSet(vaporIdx, O_DISABLE, 1);
	
		Message0(TXT_SLEEPING);
	
		dragonIdx = BrushFind(345);
		dragonEyesIdx = BrushFind(346);
		dragonMouthIdx = BrushFind(347);
		BrushSet(dragonIdx, O_DRAW, 0);
		BrushSet(dragonEyesIdx, O_DRAW, 0);
		BrushSet(dragonMouthIdx, O_DRAW, 0);
		
		dragonSleepIdx = BrushFind(348);
		dragonSleepMouthIdx = BrushFind(349);
		BrushSet(dragonSleepIdx, O_DRAW, 3);
		BrushSet(dragonSleepMouthIdx, O_DRAW, 3);
		
		BrushSet(dragonIdx, O_STATUS, 2);
	}
}

// Trigger dragon breath
func CollideObject_352_1()
{
	dragonIdx = BrushFind(345);
	dragonStatus = BrushGet(dragonIdx, O_STATUS);
	if (dragonStatus == 0)
	{
		BrushSet(dragonIdx, O_STATUS, 1);
		fireIdx = ObjFind(354);
		ObjSet(fireIdx,O_DISABLE,0);
	}
}

func UpdateRoom_12_0()
{
	AIUpdateAcidRain(ObjFind(356), ObjFind(357));
}

func UpdateRoom_14_1()
{
	AIUpdateAcidRain(ObjFind(358), ObjFind(359));
}

func UpdateRoom_15_1()
{
	AIUpdateAcidRain(ObjFind(360), ObjFind(361));
	AIUpdateAcidRain(ObjFind(362), ObjFind(363));
}

func UpdateRoom_1_4()
{
	ratIdx = ObjFind(364);
	AIUpdateRat(ratIdx);
}

func UpdateRoom_0_3()
{
	batIdx = ObjFind(366);
	AIUpdateFly(batIdx);
	batIdx = ObjFind(367);
	AIUpdateFly(batIdx);
}

// Hall of dreaded doors
func UpdateRoom_0_4()
{
	gateIdx = ObjFind(368);
	target = ObjGet(gateIdx, O_TARGET);
	if (target == 0)
	{
		if (ObjGet(gateIdx, O_CLASS) != CLASS_NONE)
		{
			ObjSet(gateIdx, O_CLASS, CLASS_NONE);
		}
	}
	AIUpdateTrain(gateIdx);
	
	ratIdx = ObjFind(365);
	AIUpdateRat(ratIdx);
}

// Right lever
func ActionObject_373()
{
	gateIdx = ObjFind(368);
	if (ObjGet(gateIdx,O_TARGET)!=0)
	{
		return;
	}
	
	leverIdx = ObjFind(373);
	frame = ObjGet(leverIdx, O_FRAME);
	ObjSet(leverIdx, O_FRAME, !frame);
	
	recentTarget = ObjGet(gateIdx, O_RECENTTARGET);
	if (recentTarget == 369)
	{
		MoveGate(370);
	}
	else if (recentTarget == 370)
	{
		MoveGate(369);
	}
	else if (recentTarget == 371)
	{
		MoveGate(370);
	}
	else if (recentTarget == 372)
	{
		MoveGate(369);
	}
}

// Left lever
func ActionObject_374()
{
	gateIdx = ObjFind(368);
	if (ObjGet(gateIdx,O_TARGET)!=0)
	{
		return;
	}
	
	leverIdx = ObjFind(374);
	frame = ObjGet(leverIdx, O_FRAME);
	ObjSet(leverIdx, O_FRAME, !frame);

	recentTarget = ObjGet(gateIdx, O_RECENTTARGET);
	if (recentTarget == 369)
	{
		MoveGate(370);
	}
	else if (recentTarget == 370)
	{
		MoveGate(371);
	}
	else if (recentTarget == 371)
	{
		MoveGate(372);
	}
	else if (recentTarget == 372)
	{
		MoveGate(369);
	}
}

func MoveGate(waypointId)
{
	gateIdx = ObjFind(368);
	wallIdx = BrushFind(375);
	ObjSet(gateIdx, O_TARGET, waypointId);
	ObjSet(gateIdx, O_RECENTTARGET, waypointId);
	ObjSet(gateIdx, O_CLASS, CLASS_KILL);
	waypointIdx = ObjFind(waypointId);
	waypointY = ObjGet(waypointIdx, O_Y);
	BrushSet(wallIdx, B_Y, waypointY + 88);
	GameCommand(CMD_REFRESH);
}

// Trap
func CollideObject_379_1()
{
	TriggerTrap();
}

func CollideObject_379_2()
{
	TriggerTrap();
}

func TriggerTrap()
{
	trapIdx = BrushFind(378);
	trapStatus = BrushGet(trapIdx, O_STATUS);
	if (trapStatus == 0)
	{
		BrushSet(trapIdx, O_STATUS, 1);
		WaitFrames(8);
		BrushSet(trapIdx, B_DRAW, 1);
		GameCommand(CMD_REFRESH);
		BrushPlayAnimFrames( trapIdx, {1,2,2,2,2,1,0} );
		BrushSet(trapIdx, B_DRAW, 3);
		GameCommand(CMD_REFRESH);
		BrushSet(trapIdx, O_STATUS, 0);
	}
}

// Closed tavern doors
func ActionObject_400()
{
	ClosedDoor();
}

// Closed tavern doors
func ActionObject_401()
{
	ClosedDoor();
}

// Closed tavern doors
func ActionObject_402()
{
	ClosedDoor();
}

// Pirate first dialog
func CollideObject_403_1()
{
	pirateIdx = ObjFind(404);
	pirateStatus = ObjGet(pirateIdx,O_STATUS);
	if (pirateStatus==0)
	{
		Message2(DLG_PIRATE_1);
		Message1(DLG_PIRATE_2_D);
		Message2(DLG_PIRATE_3);
		Message1(DLG_PIRATE_4_D);
		Message2(DLG_PIRATE_5);
		Message1(DLG_PIRATE_6_D);
		Message2(DLG_PIRATE_7);
		Message1(DLG_PIRATE_8_D);
		Message2(DLG_PIRATE_9);
		Message1(DLG_PIRATE_10_D);
		ObjSet(pirateIdx,O_STATUS,1);
	}
}

func ActionObject_404()
{
	pirateIdx = ObjFind(404);
	pirateStatus = ObjGet(pirateIdx,O_STATUS);
	if (pirateStatus==1)
	{
		if (InventoryHasItem(132))
		{
			ActionItem();
		}
		else
		{
			Message1(DLG_PIRATE_11_D);
			Message2(DLG_PIRATE_12);
			Message1(DLG_PIRATE_13_D);
			Message2(DLG_PIRATE_14);
			Message1(DLG_PIRATE_15_D);
			Message2(DLG_PIRATE_16);
			Message1(DLG_PIRATE_17_D);
		}
	}
	else if (pirateStatus==2)
	{
		Message1(DLG_PIRATE_28_D);
		Message2(DLG_PIRATE_29);
		Message1(DLG_PIRATE_30_D);
		Message2(DLG_PIRATE_31);
	}
}

func UseObject_404(idx)
{
	pirateIdx = ObjFind(404);
	pirateStatus = ObjGet(pirateIdx,O_STATUS);
	if (pirateStatus==1)
	{
		if (TryUseItem(idx, 132, 1, 1))
		{
			Message1(DLG_PIRATE_18_D);
			Message2(DLG_PIRATE_19);
			Message1(DLG_PIRATE_20_D);
			Message2(DLG_PIRATE_21);
			Message1(DLG_PIRATE_22_D);
			Message2(DLG_PIRATE_23);
			Message1(DLG_PIRATE_24_D);
			Message2(DLG_PIRATE_25);
			Message1(DLG_PIRATE_26_D);
			Message2(DLG_PIRATE_27);
			cutlassIdx = ObjFind(133);
			ObjSet(cutlassIdx, O_DISABLE, 0);
			ObjSet(pirateIdx,O_STATUS,2);
		}
	}
}

// Closed house on bay
func ActionObject_405()
{
	ClosedDoor();
}

// Inside the toy shop
func OpenRoom_9_6()
{
	shopIdx = ObjFind(408);
	shopStatus = ObjGet(shopIdx, O_STATUS);
	if (shopStatus == 1)
	{
		ObjSet(shopIdx, O_STATUS, 2);
	}
}

func CollideObject_410_1()
{
	shopIdx = ObjFind(408);
	shopStatus = ObjGet(shopIdx, O_STATUS);
	if (shopStatus == 0)
	{
		ShopKeeperAppears();

		WaitFrames(48);

		Message2(DLG_SHOP_2);
		Message1(DLG_SHOP_3_D);
		Message2(DLG_SHOP_4);
		Message2(DLG_SHOP_5);
		Message1(DLG_SHOP_6_D);
		Message2(DLG_SHOP_7);
		Message1(DLG_SHOP_8_D);
		Message2(DLG_SHOP_9);
		Message1(DLG_SHOP_10_D);
		Message2(DLG_SHOP_11);
		Message1(DLG_SHOP_12_D);
		Message2(DLG_SHOP_13);
		Message1(DLG_SHOP_14_D);
		Message2(DLG_SHOP_15);
		Message1(DLG_SHOP_16_D);
		Message2(DLG_SHOP_17);
		Message1(DLG_SHOP_18_D);
		Message2(DLG_SHOP_19);
		Message1(DLG_SHOP_20_D);
		Message2(DLG_SHOP_21);
		Message1(DLG_SHOP_22_D);
		Message2(DLG_SHOP_23);
		Message1(DLG_SHOP_24_D);

		ShopKeeperDisappears();

		ObjSet(shopIdx, O_STATUS, 1);
	}
	else if (shopStatus == 2)
	{
		ticketIdx = ObjFind(123);

		if (InventoryFind(ticketIdx) != -1)
		{
			ShopKeeperAppears();

			WaitFrames(48);

			InventorySub(ticketIdx);
			Message1(DLG_SHOP_26_D);
			Message2(DLG_SHOP_27);
			Message1(DLG_SHOP_28_D);
			
			pacmanIdx = ObjFind(134);
			ObjSet(pacmanIdx, O_DISABLE, 0);

			ShopKeeperDisappears();

			ObjSet(shopIdx, O_STATUS, 3);
		}
	}
}

func ShopKeeperAppears()
{
	WaitFrames(48);

	shopIdx = ObjFind(408);	
	smokeIdx = ObjFind(409);
	ObjSet(smokeIdx, O_DISABLE, 0);
	ObjPlayAnimFrames(smokeIdx, {0,1,2,3,2,1,0,1,2,3,2,1,0});
	ObjSet(smokeIdx, O_DISABLE, 1);
	ObjSet(shopIdx, O_DISABLE, 0);

	Message0(DLG_SHOP_1);
}

func ShopKeeperDisappears()
{
	WaitFrames(48);

	Message0(DLG_SHOP_25);

	shopIdx = ObjFind(408);
	smokeIdx = ObjFind(409);
	ObjSet(shopIdx, O_DISABLE, 1);
	ObjSet(smokeIdx, O_DISABLE, 0);
	ObjPlayAnimFrames(smokeIdx, {0,1,2,3,2,1,0,1,2,3,2,1,0});
	ObjSet(smokeIdx, O_DISABLE, 1);
}

// Grand Dizzy dialogs
func ActionObject_413()
{
	granddIdx = ObjFind(413);
	granddStatus = ObjGet(granddIdx,O_STATUS);
	if (granddStatus==0)
	{
		Message1(DLG_GRANDD_1_D);
		Message1(DLG_GRANDD_2_D);
		Message1(DLG_GRANDD_3_D);
		ObjSet(granddIdx, O_STATUS, 1);
	}
	else if (granddStatus==1)
	{
		if (InventoryHasItem(136))
		{
			ActionItem();
		}
		else
		{
			Message1(DLG_GRANDD_1_D);
			Message1(DLG_GRANDD_2_D);
			Message1(DLG_GRANDD_3_D);
		}
	}
	else if (granddStatus==2)
	{
		Message2(DLG_GRANDD_6);
		Message1(DLG_GRANDD_7_D);
		Message2(DLG_GRANDD_8);
		Message1(DLG_GRANDD_9_D);
		Message2(DLG_GRANDD_10);
		Message1(DLG_GRANDD_11_D);
		Message2(DLG_GRANDD_12);
		Message1(DLG_GRANDD_13_D);
		ObjSet(granddIdx, O_STATUS, 3);
	}
	else if (granddStatus==3)
	{
		Message1(DLG_GRANDD_14_D);
		Message2(DLG_GRANDD_15);
		Message1(DLG_GRANDD_16_D);
		Message2(DLG_GRANDD_17);
		Message1(DLG_GRANDD_18_D);
		Message2(DLG_GRANDD_19);
		Message1(DLG_GRANDD_20_D);
	}
}

func UseObject_413(idx)
{
	granddIdx = ObjFind(413);
	granddStatus = ObjGet(granddIdx,O_STATUS);
	if (granddStatus==1)
	{
		if (TryUseItem(idx, 136, 1, 1))
		{
			Message1(DLG_GRANDD_4_D);
			Message0(DLG_GRANDD_5);
			ObjSet(granddIdx, O_ANIM, 2);
			ObjSet(granddIdx, O_STATUS, 2);
			mouthIdx = BrushFind(412);
			BrushSet(mouthIdx, B_DRAW, 1);
			GameCommand(CMD_REFRESH);
		}
	}
}

// Witch
func CollideObject_329_1()
{
	witchIdx = ObjFind(329);
	witchStatus = ObjGet(witchIdx, O_STATUS);
	if (witchStatus==0)
	{
		Message2(DLG_WITCH_10, COLOR_YELLOW);
		Message1(DLG_WITCH_11_D);
		Message2(DLG_WITCH_12, COLOR_YELLOW);
		Message1(DLG_WITCH_13_D);
		Message2(DLG_WITCH_14, COLOR_YELLOW);
		Message1(DLG_WITCH_15_D);
		ObjSet(witchIdx, O_STATUS, 1);
	}
}

func UseObject_329(idx)
{
	witchIdx = ObjFind(329);
	witchStatus = ObjGet(witchIdx, O_STATUS);
	if (witchStatus==1)
	{
		if (TryUseItem(idx, 114, 1))
		{
			Message1(DLG_WITCH_17_D);
			Message2(DLG_WITCH_18, COLOR_YELLOW);
			Message2(DLG_WITCH_19, COLOR_YELLOW);
			Message2(DLG_WITCH_20, COLOR_YELLOW);
			Message2(DLG_WITCH_21, COLOR_YELLOW);
			Message2(DLG_WITCH_22, COLOR_YELLOW);
			Message1(DLG_WITCH_23_D);
			ObjSet(witchIdx, O_STATUS, 2);
		}
	}
}

func CollideObject_415_1()
{
	blockIdx = BrushFind(417);
	BrushSet(blockIdx, B_DRAW, 0);
	GameCommand(CMD_REFRESH);
	Message2(DLG_WITCH_16, COLOR_YELLOW);
	CM_EnterJump(-1, CM_DEFPOW);
}

func CollideObject_416_1()
{
	blockIdx = BrushFind(417);
	BrushSet(blockIdx, B_DRAW, 2);
	GameCommand(CMD_REFRESH);
	witchIdx = ObjFind(329);
	witchStatus = ObjGet(witchIdx, O_STATUS);
	if (witchStatus==4)
	{
		Message2(DLG_WITCH_24_L);
		Message2(DLG_WITCH_25, COLOR_YELLOW);
		Message2(DLG_WITCH_26_L);
		ObjSet(witchIdx, O_STATUS, 5);
	}	
}

func UseObject_418(idx)
{
	witchIdx = ObjFind(329);
	witchStatus = ObjGet(witchIdx, O_STATUS);
	if (witchStatus<5)
	{
		if (TryUseItem(idx, 133))
		{
			Message2(DLG_WITCH_16, COLOR_YELLOW);
			CM_EnterJump(-1, CM_DEFPOW);
		}
	}
	else if (witchStatus==5)
	{
		if (TryUseItem(idx, 133, 1))
		{
			WaitFrames(24);
			chandelierIdx = ObjFind(421);
			ObjSet(chandelierIdx, O_Y, ObjGet(chandelierIdx, O_Y) + 1);
			WaitFrames(24);

			Message0(TXT_CUT_ROPE);

			candle1Idx = BrushFind(422);
			candle2Idx = BrushFind(423);
			topIdx = BrushFind(428);
			ropeIdx = ObjFind(418);
			BrushSet(candle1Idx, B_DRAW, 0);
			BrushSet(candle2Idx, B_DRAW, 0);
			BrushSet(topIdx, B_DRAW, 0);
			ObjSet(ropeIdx, O_DISABLE, 1);
			ObjSet(chandelierIdx, O_TARGET, 424);

			GameCommand(CMD_REFRESH);
		}
	}
}

func OpenRoom_1_3()
{
	witchIdx = ObjFind(329);
	witchStatus = ObjGet(witchIdx, O_STATUS);
	if (witchStatus==3 && InventoryHasItem(133))
	{
		dylanIdx = ObjFind(420);
		ObjSet(dylanIdx, O_DISABLE, 0);
		ObjSet(witchIdx, O_STATUS, 4);
	}
}

func UpdateRoom_1_3()
{
	chandelierIdx = ObjFind(421);
	AIUpdateTrain(chandelierIdx);
	if (ObjGet(chandelierIdx, O_TARGET) == 426)
	{
		fid = gs_fid( "KillWitch" );
		if(fid!=-1)	ScrRequest(fid);
	}

	pogieIdx = ObjFind(430);
	AIUpdateSnake(pogieIdx);
	if (ObjGet(pogieIdx, O_X) <= 248)
	{
		ObjSet(pogieIdx, O_DISABLE, 1);
	}
}

func KillWitch()
{
	chandelierIdx = ObjFind(421);
	ObjSet(chandelierIdx, O_TARGET, 0);

	Message2(DLG_WITCH_27, COLOR_YELLOW);

	ObjSet(chandelierIdx, O_DISABLE, 1);
	
	witchIdx = ObjFind(329);
	ObjSet(witchIdx, O_DISABLE, 1);

	wallIdx = ObjFind(415);
	ObjSet(wallIdx, O_DISABLE, 1);

	broomIdx = ObjFind(137);
	ObjSet(broomIdx, O_DISABLE, 0);

	Message2(DLG_WITCH_28_L);
	Message1(DLG_WITCH_29_D);
	Message2(DLG_WITCH_30_L);
	Message1(DLG_WITCH_31_D);

	dylanIdx = ObjFind(420);
	ObjSet(dylanIdx, O_DISABLE, 1);

	coinIdx = ObjFind(427);
	ObjSet(coinIdx, O_DISABLE, 0);

	dylan2Idx = ObjFind(431);
	ObjSet(dylan2Idx, O_DISABLE, 0);

	RoomSet(23,4,R_STATUS,2);
}

// Wardrobe
func ActionObject_429()
{
	if (InventoryHasItem(124))
	{
		ActionItem();
	}
	else
	{
		Message1(DLG_POGIE_5_D);
		Message2(DLG_POGIE_6);
		Message1(DLG_POGIE_7_D);
	}
}

func UseObject_429(idx)
{
	if (TryUseItem(idx, 124, 1, 1))
	{
		Message1(DLG_POGIE_8_D);
		Message2(DLG_POGIE_9);
		Message1(DLG_POGIE_10_D);
		Message2(DLG_POGIE_11);
		Message1(DLG_POGIE_12_D);
		Message2(DLG_POGIE_13);
		wardrobeIdx = ObjFind(429);
		ObjSet(wardrobeIdx, O_FRAME, 1);
		pogieIdx = ObjFind(430);
		ObjSet(pogieIdx, O_DISABLE, 0);
		pogie2Idx = ObjFind(435);
		ObjSet(pogie2Idx, O_DISABLE, 0);
		RoomSet(23,4,R_STATUS,3);
	}
}

func OpenRoom_23_4()
{
	ScrRequest( gs_fid("WizardScene") );
}

func WizardScene()
{
	status = RoomGet(23,4,R_STATUS);
	println(status);
	if (status == 0)
	{
		WaitFrames(48);
		Message2(DLG_THEO_1, COLOR_YELLOW);
		Message1(DLG_THEO_2_D);
		Message2(DLG_THEO_3, COLOR_YELLOW);
		Message1(DLG_THEO_4_D);
		Message2(DLG_THEO_5, COLOR_YELLOW);
		Message1(DLG_THEO_6_D);
		Message2(DLG_THEO_7, COLOR_YELLOW);
		Message1(DLG_THEO_8_D);
		Message2(DLG_THEO_9, COLOR_YELLOW);
		Message1(DLG_THEO_10_D);
		Message2(DLG_THEO_11, COLOR_YELLOW);
		Message1(DLG_THEO_12_D);
		Message2(DLG_THEO_13, COLOR_YELLOW);
		RoomSet(23,4,R_STATUS,1);
	}
	else if (status == 1)
	{
		WaitFrames(48);
		Message2(DLG_THEO_14, COLOR_YELLOW);
		Message1(DLG_THEO_15_D);
		Message2(DLG_THEO_16, COLOR_YELLOW);
	}
	else if (status == 2)
	{
		WaitFrames(48);
		Message2(DLG_THEO_17, COLOR_YELLOW);
		Message1(DLG_THEO_18_D);
		Message2(DLG_THEO_19, COLOR_YELLOW);
		Message1(DLG_THEO_20_D);
	}
}

func UpdateRoom_23_4()
{
	pogieIdx = ObjFind(435);
	AIUpdateSnake(pogieIdx);
	pogieStatus = ObjGet(pogieIdx, O_STATUS);
	if (pogieStatus < 4)
	{
		if (ObjGet(pogieIdx, O_X) == 6000)
		{
			ObjSet(pogieIdx, O_STATUS, pogieStatus+1);
		}
	}
	else if (pogieStatus == 4)
	{
		ScrRequest( gs_fid("PogieScene") );
	}
}

func PogieScene()
{
	curtainsIdx = ObjFind(432);
	ObjSet(curtainsIdx, O_FRAME, 1);
	pogieIdx = ObjFind(435);
	ObjSet(pogieIdx, O_DISABLE, 1);
	Message1(DLG_POGIE_14_D);
	Message2(DLG_POGIE_15);
	Message1(DLG_POGIE_16_D);
	ObjSet(curtainsIdx, O_FRAME, 2);
	doorIdx = ObjFind(433);
	ObjSet(doorIdx, O_MATERIAL, MAT_DOOR);
	ObjSet(pogieIdx, O_STATUS, 5);
}

func ActionObject_433()
{
	ClosedDoor();
}

func UpdateRoom_23_3()
{
	pogieIdx = ObjFind(436);
	AIUpdateSnake(pogieIdx);
}
/////////////////////////////////////////////////////////////////////////////////
