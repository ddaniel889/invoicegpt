const path = require("path");
const fs = require("fs");

const webpush = require("web-push");

const AWS = require("aws-sdk");

const s3 = new AWS.S3({
  accessKeyId: "SCW8EPCVF1YTQXK0AC7P",
  secretAccessKey: "cd4ea464-15e8-4baf-848d-8db28cd880cf",
  endpoint: "https://s3.fr-par.scw.cloud",
  s3ForcePathStyle: true,
});



const { v4: uuidv4 } = require("uuid");

const { connectDB } = require("./utils");




const { catchedAsync } = require("../utils/err");
const { sendEmail, getTemplate } = require("../services/email");
const { log } = require("console");


const { languageToLan } = require("../services/gpt-meet");


const updateNote = async (req, res) => {
  try {
    const { lan, category, id, ...data } = req.body;

    const user = req.user;
    const token = user.tokenGPT;
    const userId = user._id.split("_").pop();

    const db = await connectDB(`db_update_notes`);


    console.log('data', category, data)

    let dataToInsert = {
      ...data,
      ...(category && { category: category }),
      // ...(category && { ref: category.ref }),
      lan: lan,
      id: id,
      ref: id,
      owner: userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    let categoryToInsert = {
      category: category,
      lan: lan,
      type: "category",
      owner: userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }


    if (dataToInsert.id) {
      console.log('dataToInsert.id', dataToInsert.id)
      const dataToInsertExists = await db.find({
        selector: {
          id: dataToInsert.id,
          lan: lan,
        },
      });

      console.log('dataToInsertExists', dataToInsertExists)

      if (dataToInsertExists.docs.length > 0) {
        await db.insert({
          ...dataToInsert,
          _rev: dataToInsertExists.docs[0]._rev,
          _id: dataToInsertExists.docs[0]._id,
        });
      } else {
        console.log('!!!new note'.dataToInsert)
        await db.insert(dataToInsert);
      }
    } else {
      console.log('new note')
      const response = await db.insert(dataToInsert);
      console.log('response', response)
      dataToInsert.id = response.id;
    }

    const categoryToInsertExists = await db.find({
      selector: {
        // ref: category.ref,
        type: "category",
        lan: lan,
      },
    });

    if (categoryToInsertExists.docs.length > 0) {
      await db.insert({
        ...categoryToInsert,
        _rev: categoryToInsertExists.docs[0]._rev,
      });
    } else {
      await db.insert(categoryToInsert);
    }


    return res.status(200).json({
      success: true,
      message: "Note added successfully",
      // category: categoryToInsert,
      data: dataToInsert,
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({
      success: false,
      error: error.message,
      code: "256"
    });
  }
}


const fixedNote = async (req, res) => {
  try {
    const { id, lan, fixed } = req.body;
    const db = await connectDB(`db_update_notes`);
   
   console.log('id', id)
   console.log('lan', lan)
   console.log('fixed', fixed)
    const note = await db.find({
      selector: {
        id: id,
        lan: lan,
      },
      limit: 1,
    });

    console.log('note', note)

    if (note.docs.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    console.log('end4njrnj')

    const updatedNote = {
      ...note.docs[0],
      fixed: fixed,
    };

    await db.insert(updatedNote);


    return res.status(200).json({
      success: true,
      message: "Note fixed successfully",
      data: {
        id: updatedNote.id,
        fixed: fixed
      }
    });
  } catch (error) {
    console.error("Error:", error);
  }
}

const getUpdateNotes = async (req, res) => {
  try {
    const db = await connectDB(`db_update_notes`);

    const { lan, id, search } = req.query;

    let conditions = [
      { lan: lan },
      { id: { $exists: true } },
      // { $or: [ { type: { $ne: "category" } }, { type: { $exists: false } } ] }
    ];


    // if (id) {
    //   conditions.push({ $or: [{ ref: id }, { id: id }] });
    // }else 
    if (search) {
      conditions.push({
        $or: [
          { name: { $regex: `(?i)${search}` } },
          { description: { $regex: `(?i)${search}` } },
          { note: { $regex: `(?i)${search}` } },
          { commit: { $regex: `(?i)${search}` } },
          // { data: { $regex: `(?i)${search}` } },
          { ref: { $regex: `(?i)${search}` } }
        ]
      });
    }


    let selector = { $and: conditions };

    if (id) {
      selector = { id: id, lan: lan };
    }
    // selector = {}

    console.log('selector note', selector)

    // console.log('selector note', selector["$and"][1])

    const responseData = await db.find({
      selector: selector,
      limit: 100000,
    });


    console.log('responseData note', responseData)
    // for (item of responseData.docs) {
    //   db.destroy(item._id, item._rev);
    // }



    const responseCategory = await db.find({
      selector: {
        lan: lan,
        type: "category",
      },
      limit: 100000,
    });

    // Build global info statistics across all updates using lightweight Couch queries (only _id)
    let info = {};
    try {
      const now = new Date();
      const currentMonth = now.getMonth() + 1;
      const currentYear = now.getFullYear();
      const startOfMonth = new Date(currentYear, now.getMonth(), 1).toISOString();
      const endOfMonth = new Date(currentYear, now.getMonth() + 1, 0, 23, 59, 59, 999).toISOString();
      const startOfYear = new Date(currentYear, 0, 1).toISOString();
      const endOfYear = new Date(currentYear, 11, 31, 23, 59, 59, 999).toISOString();

      const baseNonCategory = { $or: [{ type: { $ne: "category" } }, { type: { $exists: false } }] };

      const [totalRes, pendentUpdates, monthRes, yearRes] = await Promise.all([
        db.find({
          selector: {
            $and: [
              baseNonCategory,
              { lan: lan },
            ],
          },
          fields: ["_id"],
          limit: 1000000,
        }),
        db.find({
          selector: {
            $and: [
              baseNonCategory,
              { status: 300 },
              { lan: lan }
            ]
          },
          fields: ["_id"],
          limit: 1000000,
        }),
        db.find({
          selector: {
            $and: [
              baseNonCategory,
              {
                $or: [
                  { month: currentMonth },
                  { createdAt: { $gte: startOfMonth, $lte: endOfMonth } },
                ],
              },
              { lan: lan }
            ],
          },
          fields: ["_id"],
          limit: 1000000,
        }),
        db.find({
          selector: {
            $and: [
              baseNonCategory,
              {
                $or: [
                  { year: currentYear },
                  { createdAt: { $gte: startOfYear, $lte: endOfYear } },
                ],
              },
              { lan: lan }
            ],
          },
          fields: ["_id"],
          limit: 1000000,
        }),
      ]);

      info = {
        totalUpdates: totalRes?.docs?.length || 0,
        pendentUpdates: pendentUpdates?.docs?.length || 0,
        monthUpdates: monthRes?.docs?.length || 0,
        yearUpdates: yearRes?.docs?.length || 0,
      };
    } catch (e) {
      info = { totalUpdates: 0, status201: 0, month: 0, year: 0 };
    }


    if (id) {
      return res.status(200).json({
        success: true,
        note: responseData.docs[0],
        categories: responseCategory.docs,
        info: info,
      });
    }


    return res.status(200).json({
      success: true,
      notes: responseData.docs,
      categories: responseCategory.docs,
      info: info,
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({
      success: false,
      error: error.message,
      code: "256"
    });
  }
}


const deleteUpdateNote = async (req, res) => {
  try {
    const { id, lan = null } = req.body;

    console.log('id deletentoe', id);
    const db = await connectDB(`db_update_notes`);

    if (id === 'all') {
      const list = await db.find({
        selector: {
        },
        limit: 100000,
      });

      for (const doc of list.docs) {
        await db.destroy(doc._id, doc._rev);
      }

      return res.status(200).json({
        success: true,
        data: 'all',
        message: "All notes deleted successfully",
      });
    } else {

      const doc = await db.find({
        selector: {
          lan: lan,
          id: id,
          id: { $exists: true },
          // $or: [
          //   { ref: id },
          //   { _id: id }
          // ],
          // type: { $ne: "category" }
        },
      })

      console.log('doc3443', doc)
      if (doc.docs.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Note not found",
        });
      }

      console.log('doc.docs[0].id', doc.docs[0]);
      const response = await db.destroy(doc.docs[0]._id, doc.docs[0]._rev);

      return res.status(200).json({
        success: true,
        message: "Note deleted successfully",
        data: {
          id: doc.docs[0].id,
        },
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
      code: "256"
    });
  }
}

const deleteCategoryNote = async (req, res) => {
  try {
    const { id, lan } = req.body;

    const db = await connectDB(`db_update_notes`);

    const result = await db.find({
      selector: {
        $or: [
          { ref: id },
          { id: id }
        ],
        lan: lan,
        type: "category",
      },
    })

    if (result.docs.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    } else {
      const response = await db.destroy(result.docs[0]._id, result.docs[0]._rev);

      return res.status(200).json({
        success: true,
        message: "Category deleted successfully",
        data: response,
      });
    }


  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({
      success: false,
      error: error.message,
      code: "256"
    });
  }
}


const translateNote = async (req, res) => {
  try {
    const { lan, id, ...data } = req.body;

    const user = req.user;
    const token = user.tokenGPT;

    console.log('id translate', id)
    const db = await connectDB(`db_update_notes`);

    const result = await db.find({
      selector: {
        $or: [
          { ref: id },
          { id: id },
          // { category: { $exists: true } }
        ],
      },
    });

    // console.log('result translae', result)

    if (result.docs.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    // const languages = ['spanish','english','portuguese','italian','french','german','chinese','japanese']

    const resultData = result.docs[0];
    console.log('resultData', resultData)

    const translateData = {
      name: resultData.name,
      description: resultData.description,
      category: resultData.category,
      note: resultData.note,
      commit: resultData.commit,
    }

    const languageToLanResult = await languageToLan({ text: translateData, language: lan, token: token });

    console.log('result translate', languageToLanResult)

    const dataToInsert = Object.keys(languageToLanResult)


    for (const lan of dataToInsert) {
      console.log('lan', lan)
      const dbResult = await db.find({
        selector: {
          id: id,
          lan: lan,
        },
      });

      if (dbResult.docs.length > 0) {
        const data = {
          ...dbResult.docs[0],
          ...languageToLanResult[lan],
          translate: true,
          lan: lan,
        }

        await db.insert(data);
      } else {
        const data = {
          ...result.docs[0],
          ...languageToLanResult[lan],
          translate: true,
          lan: lan,
        }

        delete data._id;
        delete data._rev;

        await db.insert(data);
      }

    }


    return res.status(200).json({
      success: true,
      message: "Note found successfully",
      data: {
        id: result.docs[0].id,
      }
      // data: result.docs[0],
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({
      success: false,
      error: error.message,
      code: "256"
    });
  }
}

const updateReactionNote = async (req, res) => {
  try {
    const { id, lan, info } = req.body;


    const db = await connectDB(`db_update_notes`);

    const result = await db.find({
      selector: {
        lan: lan,
        $or: [
          { ref: id },
          { id: id },
        ],
      },
    });

    console.log('result3333333', result)


    if (result.docs.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }


    const resultData = result.docs[0];


    console.log('resultData3333333', resultData)
    await db.insert({
      ...resultData,
      info: {
        ...resultData.info,
        [info]: resultData.info[info] + 1,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Note found successfully",
      data: result.docs[0],
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({
      success: false,
      error: error.message,
      code: "256"
    });
  }
}




module.exports = {
  getUpdateNotes: catchedAsync(getUpdateNotes),
  updateNote: catchedAsync(updateNote),
  fixedNote: catchedAsync(fixedNote),
  deleteUpdateNote: catchedAsync(deleteUpdateNote),
  deleteCategoryNote: catchedAsync(deleteCategoryNote),
  translateNote: catchedAsync(translateNote),
  updateReactionNote: catchedAsync(updateReactionNote),
};
